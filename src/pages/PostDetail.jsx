import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Post, Comment, User } from '../entities/all';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { MessageCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import LoadingState from '../components/ui/loading-state';

export default function PostDetail() {
    const [searchParams] = useSearchParams();
    const postId = searchParams.get('postId');
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newComment, setNewComment] = useState('');
    const [user, setUser] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            if (!postId) return;
            
            try {
                const [postData, commentsData, userData] = await Promise.all([
                    Post.get(postId),
                    Comment.list(),
                    User.me()
                ]);
                setPost(postData);
                setComments(commentsData.filter(comment => comment.post_id === postId));
                setUser(userData);
            } catch (error) {
                console.error('Error loading data:', error);
            }
            setLoading(false);
        };
        loadData();
    }, [postId]);

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        try {
            await Comment.create({
                post_id: postId,
                content: newComment.trim(),
                author_name: user?.full_name || 'Anonymous'
            });
            setNewComment('');
            // Refresh comments
            const commentsData = await Comment.list();
            setComments(commentsData.filter(comment => comment.post_id === postId));
        } catch (error) {
            console.error('Error adding comment:', error);
        }
    };

    if (loading) {
        return <LoadingState />;
    }

    if (!post) {
        return (
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4">Post not found</h2>
                    <Link to="/" className="text-blue-600 hover:underline">Go back home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
                <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-700">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Home
                </Link>
            </div>

            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg mb-8">
                <CardContent className="p-6">
                    <div className="mb-4">
                        <h1 className="text-3xl font-bold text-slate-900 mb-4">{post.title}</h1>
                        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                    </div>
                    
                    {post.media_url && (
                        <div className="mt-6 rounded-xl overflow-hidden border">
                            {post.media_type === 'image' ? (
                                <img src={post.media_url} alt="Post media" className="w-full h-auto object-cover" />
                            ) : (
                                <video src={post.media_url} controls className="w-full h-auto" />
                            )}
                        </div>
                    )}
                </CardContent>
            </Card>

            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-slate-900 flex items-center">
                    <MessageCircle className="w-6 h-6 mr-2" />
                    Comments ({comments.length})
                </h3>

                <Card className="bg-white/60 backdrop-blur-sm border-white/20">
                    <CardContent className="p-6">
                        <form onSubmit={handleAddComment} className="mb-6">
                            <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                rows={3}
                                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                placeholder="Add a comment..."
                                maxLength={500}
                            />
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-sm text-slate-500">{newComment.length}/500</span>
                                <Button type="submit" disabled={!newComment.trim()}>
                                    Add Comment
                                </Button>
                            </div>
                        </form>

                        <div className="space-y-4">
                            {comments.map((comment) => (
                                <div key={comment.id} className="border-t border-slate-200 pt-4">
                                    <div className="flex items-start space-x-3">
                                        <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                                            <span className="text-sm font-medium text-slate-700">
                                                {comment.author_name?.charAt(0)?.toUpperCase()}
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-semibold text-slate-900">{comment.author_name}</div>
                                            <p className="text-slate-700 mt-1">{comment.content}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
} 