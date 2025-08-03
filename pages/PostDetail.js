import React, { useState, useEffect, useCallback } from 'react';
import { Post, Comment, Like, User } from '@/entities/all';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Send, Heart, MessageCircle, Share2, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from "framer-motion";

import LoadingState from '../components/ui/LoadingState';
import EmptyState from '../components/ui/EmptyState';
import Toast from '../components/ui/Toast';

export default function PostDetail() {
    const navigate = useNavigate();
    const location = useLocation();

    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [likes, setLikes] = useState([]);
    const [hasLiked, setHasLiked] = useState(false);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const [newComment, setNewComment] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '' });

    const showToast = (message) => {
        setToast({ show: true, message });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    const loadData = useCallback(async () => {
        setLoading(true);
        const urlParams = new URLSearchParams(location.search);
        const postId = urlParams.get('postId');

        if (!postId) {
            setLoading(false);
            return;
        }

        try {
            const [postData, commentsData, likesData, userData] = await Promise.all([
                Post.get(postId),
                Comment.filter({ post_id: postId }, "-created_date"),
                Like.filter({ post_id: postId }),
                User.me(),
            ]);

            setPost(postData);
            setComments(commentsData);
            setLikes(likesData);
            setUser(userData);
            setHasLiked(likesData.some(like => like.created_by === userData.id));

        } catch (error) {
            console.error("Error loading post details:", error);
            showToast("Failed to load post.");
        } finally {
            setLoading(false);
        }
    }, [location.search]);

    useEffect(() => {
        loadData();
    }, [loadData]);
    
    const handleLikeToggle = async () => {
        if (!post || !user) return;
        try {
            if (hasLiked) {
                const like = likes.find(l => l.created_by === user.id);
                if (like) await Like.delete(like.id);
            } else {
                await Like.create({ post_id: post.id });
            }
            loadData();
        } catch (error) {
            console.error("Error toggling like:", error);
            showToast("Something went wrong.");
        }
    };
    
    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || !post || !user) return;

        setSubmitting(true);
        try {
            await Comment.create({
                post_id: post.id,
                content: newComment,
                author_name: user.full_name,
            });
            setNewComment('');
            loadData();
        } catch (error) {
            console.error("Error adding comment:", error);
            showToast("Failed to post comment.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleShare = async () => {
        const shareUrl = window.location.href;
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

    if (loading) return <LoadingState />;
    if (!post) return <div className="text-center py-16"><EmptyState icon={MessageCircle} title="Post not found" description="This post may have been deleted or the link is incorrect." /></div>;

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AnimatePresence>{toast.show && <Toast message={toast.message} />}</AnimatePresence>

            <div className="mb-6">
                <Button variant="ghost" onClick={() => navigate(-1)} className="rounded-xl">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>
            </div>

            <div className="bg-white/60 backdrop-blur-sm border-white/20 shadow-xl rounded-2xl p-6 mb-8">
                <div className="flex items-start space-x-3 mb-4">
                    <Link to={createPageUrl("Profile", `?userId=${post.created_by}`)}>
                        <div className="w-10 h-10 bg-slate-200 rounded-xl flex-shrink-0 flex items-center justify-center"><span className="text-sm font-medium text-slate-700">{post.author_name?.charAt(0)?.toUpperCase()}</span></div>
                    </Link>
                    <div>
                        <Link to={createPageUrl("Profile", `?userId=${post.created_by}`)} className="font-semibold text-slate-900 hover:underline">{post.author_name}</Link>
                        <div className="flex items-center text-xs text-slate-500"><Clock className="w-3 h-3 mr-1" />{format(new Date(post.created_date), "MMM d, yyyy 'at' h:mm a")}</div>
                    </div>
                </div>
                <div className="space-y-4">
                    {post.title && <h1 className="text-3xl font-bold text-slate-900 leading-tight">{post.title}</h1>}
                    <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>
                    {post.media_url && (
                        <div className="mt-4 rounded-xl overflow-hidden border">
                            {post.media_type === 'image' ? <img src={post.media_url} alt="Post media" className="w-full h-auto object-cover" /> : <video src={post.media_url} controls className="w-full h-auto" />}
                        </div>
                    )}
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200/50 flex items-center justify-between text-slate-600">
                    <div className="flex items-center space-x-6">
                        <button onClick={handleLikeToggle} className="flex items-center space-x-2 hover:text-red-500 transition-colors group/like"><Heart className={`w-5 h-5 transition-all ${hasLiked ? 'text-red-500 fill-current' : 'group-hover/like:scale-110'}`} /><span className="text-sm font-medium">{likes.length}</span></button>
                        <div className="flex items-center space-x-2"><MessageCircle className="w-5 h-5" /><span className="text-sm font-medium">{comments.length}</span></div>
                    </div>
                    <button onClick={handleShare} className="flex items-center space-x-2 hover:text-blue-600 transition-colors group/share"><Share2 className="w-5 h-5 group-hover/share:scale-110 transition-transform" /></button>
                </div>
            </div>

            <div className="bg-white/60 backdrop-blur-sm border-white/20 shadow-xl rounded-2xl p-6 mb-8">
                <h3 className="text-lg font-semibold mb-4 text-slate-900">Add a comment</h3>
                <form onSubmit={handleAddComment} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-slate-200 rounded-full flex-shrink-0 flex items-center justify-center"><span className="text-sm font-medium text-slate-700">{user?.full_name?.charAt(0)?.toUpperCase()}</span></div>
                    <div className="flex-1">
                        <Textarea value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Share your thoughts..." className="rounded-xl min-h-[60px] resize-none" />
                        <div className="text-right mt-2">
                            <Button type="submit" disabled={submitting || !newComment.trim()} className="bg-blue-600 hover:bg-blue-700 rounded-xl"><Send className="w-4 h-4 mr-2" />{submitting ? "Posting..." : "Post Comment"}</Button>
                        </div>
                    </div>
                </form>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-900">Comments ({comments.length})</h3>
                {comments.length > 0 ? (
                    <AnimatePresence>
                        {comments.map(comment => (
                            <motion.div key={comment.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-start space-x-3 bg-white/40 p-4 rounded-xl">
                                <Link to={createPageUrl("Profile", `?userId=${comment.created_by}`)}><div className="w-8 h-8 bg-slate-200 rounded-full flex-shrink-0 flex items-center justify-center"><span className="text-sm font-medium text-slate-700">{comment.author_name?.charAt(0)?.toUpperCase()}</span></div></Link>
                                <div className="flex-1">
                                    <div className="flex items-baseline space-x-2">
                                        <Link to={createPageUrl("Profile", `?userId=${comment.created_by}`)} className="font-semibold text-slate-800 text-sm hover:underline">{comment.author_name}</Link>
                                        <span className="text-xs text-slate-500">{format(new Date(comment.created_date), 'MMM d')}</span>
                                    </div>
                                    <p className="text-slate-700">{comment.content}</p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                ) : (
                    <p className="text-slate-500 text-center py-8">Be the first to comment.</p>
                )}
            </div>
        </div>
    );
}