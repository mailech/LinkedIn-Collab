import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Post, User } from '../entities/all';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Plus, Image, Video } from 'lucide-react';

export default function CreatePost() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loadUser = async () => {
            const currentUser = await User.me();
            setUser(currentUser);
        };
        loadUser();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!content.trim()) return;

        setLoading(true);
        try {
            const newPost = await Post.create({
                title: title.trim() || null,
                content: content.trim(),
                author_name: user?.full_name || 'Anonymous'
            });
            console.log('Post created successfully:', newPost);
            
            // Clear form
            setTitle('');
            setContent('');
            
            // Navigate to home page without page reload
            navigate('/', { replace: true });
            
            // Show success message
            alert('Post created successfully!');
            
        } catch (error) {
            console.error('Error creating post:', error);
            alert('Failed to create post. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-slate-900 mb-4">Create a Post</h2>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Share your thoughts with the community.
                </p>
            </div>

            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-2">
                                Title (optional)
                            </label>
                            <input
                                type="text"
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Add a title to your post..."
                                maxLength={100}
                            />
                        </div>

                        <div>
                            <label htmlFor="content" className="block text-sm font-medium text-slate-700 mb-2">
                                Content *
                            </label>
                            <textarea
                                id="content"
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                rows={6}
                                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                placeholder="What's on your mind?"
                                maxLength={500}
                                required
                            />
                            <div className="text-right text-sm text-slate-500 mt-1">
                                {content.length}/500
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex space-x-2">
                                <Button type="button" variant="outline" size="sm">
                                    <Image className="w-4 h-4 mr-2" />
                                    Add Image
                                </Button>
                                <Button type="button" variant="outline" size="sm">
                                    <Video className="w-4 h-4 mr-2" />
                                    Add Video
                                </Button>
                            </div>
                            <Button 
                                type="submit" 
                                disabled={loading || !content.trim()}
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                {loading ? 'Creating...' : 'Create Post'}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
} 