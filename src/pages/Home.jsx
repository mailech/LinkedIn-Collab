import React, { useState, useEffect, useCallback } from "react";
import { Post, Like, Comment, User } from "../entities/all";
import { MessageCircle, Clock, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import { AnimatePresence } from "framer-motion";

import PostCard from "../components/feed/PostCard";
import LoadingState from "../components/ui/loading-state";
import EmptyState from "../components/ui/empty-state";
import Toast from "../components/ui/toast";
import { Button } from "../components/ui/button";

export default function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [user, setUser] = useState(null);
    const [toast, setToast] = useState({ show: false, message: '' });

    const showToast = (message) => {
        setToast({ show: true, message });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    const loadData = useCallback(async (showLoading = true) => {
        if (showLoading) {
            setLoading(true);
        } else {
            setRefreshing(true);
        }
        
        try {
            const [postsData, likesData, commentsData, userData] = await Promise.all([
                Post.list("-created_date"),
                Like.list(),
                Comment.list(),
                User.me()
            ]);
            
            setUser(userData);

            const postsWithStats = postsData.map(post => {
                const postLikes = likesData.filter(like => like.post_id === post.id);
                const postComments = commentsData.filter(comment => comment.post_id === post.id);
                return {
                    ...post,
                    likes: postLikes,
                    comments: postComments,
                    hasLiked: postLikes.some(like => like.created_by === userData.id)
                };
            });
            
            setPosts(postsWithStats);
            console.log('Posts loaded:', postsWithStats.length);
            
            if (!showLoading) {
                showToast('Posts refreshed!');
            }
        } catch (error) {
            console.error("Error loading data:", error);
            showToast("Failed to load feed.");
        }
        
        setLoading(false);
        setRefreshing(false);
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    // Refresh posts when page becomes visible (e.g., after creating a post)
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (!document.hidden) {
                console.log('Page became visible, refreshing posts...');
                loadData(false);
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [loadData]);

    // Also refresh when the component mounts or when navigating back
    useEffect(() => {
        const handleFocus = () => {
            console.log('Window focused, refreshing posts...');
            loadData(false);
        };

        window.addEventListener('focus', handleFocus);
        return () => window.removeEventListener('focus', handleFocus);
    }, [loadData]);

    const handleManualRefresh = () => {
        loadData(false);
    };
    
    const handleLikeToggle = async (post, hasLiked) => {
        try {
            if (hasLiked) {
                const like = post.likes.find(l => l.created_by === user.id);
                if (like) {
                    await Like.delete(like.id);
                }
            } else {
                await Like.create({ post_id: post.id });
            }
            // Refresh data to show changes
            loadData(false);
        } catch (error) {
            console.error("Error toggling like:", error);
            showToast("Something went wrong.");
        }
    };

    if (loading) {
        return <LoadingState />;
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
             <AnimatePresence>
                {toast.show && <Toast message={toast.message} />}
            </AnimatePresence>
            
            {/* Welcome Header */}
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-slate-900 mb-4">
                    Welcome back, {user?.full_name?.split(' ')[0]}
                </h2>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Discover what's happening in your community.
                </p>
            </div>

            {/* Posts Feed */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-slate-900">Recent Posts</h3>
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center text-sm text-slate-500">
                            <Clock className="w-4 h-4 mr-1" />
                            Latest first
                        </div>
                        <Button
                            onClick={handleManualRefresh}
                            disabled={refreshing}
                            variant="outline"
                            size="sm"
                            className="flex items-center space-x-2"
                        >
                            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
                        </Button>
                    </div>
                </div>

                {posts.length === 0 ? (
                    <EmptyState 
                        icon={MessageCircle}
                        title="No posts yet"
                        description="Be the first to share something with the community!"
                        actionText="Create First Post"
                        actionLink={createPageUrl("CreatePost")}
                    />
                ) : (
                    <div className="space-y-6">
                        <AnimatePresence>
                            {posts.map((post) => (
                                <PostCard 
                                    key={post.id} 
                                    post={post}
                                    onLikeToggle={handleLikeToggle}
                                    onCommentAdded={loadData}
                                    showToast={showToast}
                                    currentUser={user}
                                />
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
} 