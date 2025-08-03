import React, { useState, useRef } from "react";
import { Post, User, UploadFile } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle, Send, ArrowLeft, Image as ImageIcon, Video, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function CreatePost() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: "",
        content: ""
    });
    const [mediaFile, setMediaFile] = useState(null);
    const [mediaPreview, setMediaPreview] = useState(null);
    const [mediaType, setMediaType] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [user, setUser] = useState(null);
    const fileInputRef = useRef(null);

    React.useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        try {
            const userData = await User.me();
            setUser(userData);
        } catch (error) {
            console.error("Error loading user:", error);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setMediaFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setMediaPreview(reader.result);
            };
            reader.readAsDataURL(file);

            if (file.type.startsWith("image/")) {
                setMediaType("image");
            } else if (file.type.startsWith("video/")) {
                setMediaType("video");
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.content.trim() || !user) return;

        setIsSubmitting(true);
        let media_url = null;
        
        try {
            if (mediaFile) {
                const uploadResult = await UploadFile({ file: mediaFile });
                media_url = uploadResult.file_url;
            }

            await Post.create({
                title: formData.title.trim() || null,
                content: formData.content.trim(),
                author_name: user.full_name,
                media_url: media_url,
                media_type: mediaType
            });
            navigate(createPageUrl("Home"));
        } catch (error) {
            console.error("Error creating post:", error);
        }
        setIsSubmitting(false);
    };

    const handleInputChange = (field, value) => {
        if (field === "title" && value.length > 100) return;
        if (field === "content" && value.length > 500) return;
        
        setFormData(prev => ({ ...prev, [field]: value }));
    };
    
    const removeMedia = () => {
        setMediaFile(null);
        setMediaPreview(null);
        setMediaType(null);
        if(fileInputRef.current) fileInputRef.current.value = "";
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center space-x-4 mb-8">
                <Button variant="ghost" size="icon" onClick={() => navigate(createPageUrl("Home"))} className="rounded-xl">
                    <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Create New Post</h1>
                    <p className="text-slate-600 mt-1">Share your thoughts with the community</p>
                </div>
            </div>

            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-xl">
                <CardHeader>
                    {user && (
                        <div className="flex items-center space-x-3 text-sm text-slate-600">
                            <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                                <span className="font-medium text-slate-700">{user.full_name?.charAt(0)?.toUpperCase()}</span>
                            </div>
                            <span>Posting as <strong>{user.full_name}</strong></span>
                        </div>
                    )}
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Title (Optional)</label>
                            <Input placeholder="Give your post a catchy title..." value={formData.title} onChange={(e) => handleInputChange("title", e.target.value)} className="rounded-xl" />
                            <div className="text-xs text-slate-500 text-right">{formData.title.length}/100</div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Content <span className="text-red-500">*</span></label>
                            <Textarea placeholder="What's on your mind?..." value={formData.content} onChange={(e) => handleInputChange("content", e.target.value)} className="rounded-xl min-h-[120px]" rows={6} />
                            <div className="text-xs text-slate-500 text-right">{formData.content.length}/500</div>
                        </div>

                        {mediaPreview && (
                            <div className="relative">
                                {mediaType === 'image' ? (
                                    <img src={mediaPreview} alt="Preview" className="rounded-xl w-full" />
                                ) : (
                                    <video src={mediaPreview} controls className="rounded-xl w-full" />
                                )}
                                <Button variant="destructive" size="icon" onClick={removeMedia} className="absolute top-2 right-2 rounded-full h-8 w-8">
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                        
                        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*,video/*" className="hidden" />

                        <div className="flex justify-between items-center pt-4 border-t">
                            <div className="flex items-center space-x-2">
                                <Button type="button" variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()} className="text-slate-500 hover:text-blue-600 rounded-full">
                                    <ImageIcon className="w-5 h-5" />
                                </Button>
                                <Button type="button" variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()} className="text-slate-500 hover:text-green-600 rounded-full">
                                    <Video className="w-5 h-5" />
                                </Button>
                            </div>
                            <Button type="submit" disabled={!formData.content.trim() || isSubmitting} className="bg-blue-600 hover:bg-blue-700 rounded-xl px-8 shadow-lg">
                                {isSubmitting ? 'Publishing...' : <><Send className="w-4 h-4 mr-2" />Publish</>}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}