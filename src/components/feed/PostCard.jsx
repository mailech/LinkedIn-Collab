import React from "react";
import { Card, CardContent } from "../ui/card";
import { Heart, MessageCircle, Share2, Clock, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl, formatDate } from "../../utils";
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

    const handleProfileClick = (e) => {
        e.stopPropagation(); // Prevent post click when clicking profile
        navigate(createPageUrl("Profile", `?userId=${post.created_by}`));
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
                    {/* Profile Header */}
                    <div className="flex items-start space-x-3 mb-4">
                        <button 
                            onClick={handleProfileClick}
                            className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex-shrink-0 flex items-center justify-center hover:scale-105 transition-transform duration-200 shadow-md hover:shadow-lg"
                        >
                            <span className="text-sm font-bold text-white">{post.author_name?.charAt(0)?.toUpperCase()}</span>
                        </button>
                        <div className="flex-1">
                            <button 
                                onClick={handleProfileClick}
                                className="font-semibold text-slate-900 hover:text-blue-600 transition-colors duration-200 flex items-center group/profile"
                            >
                                {post.author_name}
                                <User className="w-3 h-3 ml-1 opacity-0 group-hover/profile:opacity-100 transition-opacity duration-200" />
                            </button>
                            <div className="flex items-center text-xs text-slate-500">
                                <Clock className="w-3 h-3 mr-1" />
                                {formatDate(post.created_date)}
                            </div>
                        </div>
                    </div>
                    
                    {/* Post Content */}
                    <div 
                        className="space-y-4 cursor-pointer group/content"
                        onClick={() => navigate(createPageUrl("PostDetail", `?postId=${post.id}`))}
                    >
                        {post.title && (
                            <h3 className="text-xl font-bold text-slate-900 leading-tight group-hover/content:text-blue-600 transition-colors duration-200">
                                {post.title}
                            </h3>
                        )}
                        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap group-hover/content:text-slate-800 transition-colors duration-200">
                            {post.content}
                        </p>
                        {post.media_url && (
                            <div className="mt-4 rounded-xl overflow-hidden border group-hover/content:shadow-lg transition-shadow duration-200">
                                {post.media_type === 'image' ? (
                                    <img src={post.media_url} alt="Post media" className="w-full h-auto object-cover" />
                                ) : (
                                    <video src={post.media_url} controls className="w-full h-auto" />
                                )}
                            </div>
                        )}
                    </div>

                    {/* Action Bar */}
                    <div className="mt-6 pt-4 border-t border-slate-200/50 flex items-center justify-between text-slate-600">
                        <div className="flex items-center space-x-6">
                            <button 
                                onClick={() => onLikeToggle(post, post.hasLiked)} 
                                className="flex items-center space-x-2 hover:text-red-500 transition-colors group/like"
                            >
                                <Heart className={`w-5 h-5 transition-all duration-200 ${post.hasLiked ? 'text-red-500 fill-current scale-110' : 'group-hover/like:scale-110'}`} />
                                <span className="text-sm font-medium">{post.likes?.length || 0}</span>
                            </button>
                            <Link 
                                to={createPageUrl("PostDetail", `?postId=${post.id}`)} 
                                className="flex items-center space-x-2 hover:text-blue-600 transition-colors group/comment"
                            >
                                <MessageCircle className="w-5 h-5 group-hover/comment:scale-110 transition-transform duration-200" />
                                <span className="text-sm font-medium">{post.comments?.length || 0}</span>
                            </Link>
                        </div>
                        <button 
                            onClick={handleShare} 
                            className="flex items-center space-x-2 hover:text-blue-600 transition-colors group/share"
                        >
                            <Share2 className="w-5 h-5 group-hover/share:scale-110 transition-transform duration-200" />
                        </button>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
} 