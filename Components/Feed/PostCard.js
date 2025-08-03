import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, MessageCircle, Share2, Clock } from "lucide-react";
import { format } from "date-fns";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

export default function PostCard({ post, onLikeToggle, showToast }) {
    const navigate = useNavigate();

    const handleShare = async () => {
        const shareUrl = `${window.location.origin}${createPageUrl("PostDetail", `?postId=${post.id}`)}`;
        if (navigator.share) {
            try {
                await navigator.share({
                    title: post.title || 'Check out this post on Pulse',
                    text: post.content,
                    url: shareUrl,
                });
            } catch (error) {
                console.error('Error sharing:', error);
            }
        } else {
            navigator.clipboard.writeText(shareUrl);
            showToast("Link copied to clipboard!");
        }
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4, type: "spring" }}
        >
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden">
                <CardContent className="p-6">
                    <div className="flex items-start space-x-3 mb-4">
                        <Link to={createPageUrl("Profile", `?userId=${post.created_by}`)}>
                            <div className="w-10 h-10 bg-slate-200 rounded-xl flex-shrink-0 flex items-center justify-center">
                                <span className="text-sm font-medium text-slate-700">{post.author_name?.charAt(0)?.toUpperCase()}</span>
                            </div>
                        </Link>
                        <div className="flex-1">
                            <Link to={createPageUrl("Profile", `?userId=${post.created_by}`)} className="font-semibold text-slate-900 hover:underline">{post.author_name}</Link>
                            <div className="flex items-center text-xs text-slate-500">
                                <Clock className="w-3 h-3 mr-1" />
                                {format(new Date(post.created_date), "MMM d, yyyy 'at' h:mm a")}
                            </div>
                        </div>
                    </div>
                    
                    <div 
                        className="space-y-4 cursor-pointer"
                        onClick={() => navigate(createPageUrl("PostDetail", `?postId=${post.id}`))}
                    >
                        {post.title && <h3 className="text-xl font-bold text-slate-900 leading-tight">{post.title}</h3>}
                        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                        {post.media_url && (
                            <div className="mt-4 rounded-xl overflow-hidden border">
                                {post.media_type === 'image' ? (
                                    <img src={post.media_url} alt="Post media" className="w-full h-auto object-cover" />
                                ) : (
                                    <video src={post.media_url} controls className="w-full h-auto" />
                                )}
                            </div>
                        )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/50 flex items-center justify-between text-slate-600">
                        <div className="flex items-center space-x-6">
                            <button onClick={() => onLikeToggle(post, post.hasLiked)} className="flex items-center space-x-2 hover:text-red-500 transition-colors group/like">
                                <Heart className={`w-5 h-5 transition-all ${post.hasLiked ? 'text-red-500 fill-current' : 'group-hover/like:scale-110'}`} />
                                <span className="text-sm font-medium">{post.likes?.length || 0}</span>
                            </button>
                            <Link to={createPageUrl("PostDetail", `?postId=${post.id}`)} className="flex items-center space-x-2 hover:text-blue-600 transition-colors group/comment">
                                <MessageCircle className="w-5 h-5 group-hover/comment:scale-110 transition-transform" />
                                <span className="text-sm font-medium">{post.comments?.length || 0}</span>
                            </Link>
                        </div>
                        <button onClick={handleShare} className="flex items-center space-x-2 hover:text-blue-600 transition-colors group/share">
                            <Share2 className="w-5 h-5 group-hover/share:scale-110 transition-transform" />
                        </button>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}