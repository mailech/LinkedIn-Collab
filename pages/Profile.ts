import React, { useState, useEffect } from "react";
import { Post, User, Like, Comment, Conversation } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { User as UserIcon, MessageCircle, Calendar, Edit3, Save, X, Send } from "lucide-react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { AnimatePresence } from "framer-motion";

import PostCard from "../components/feed/PostCard";
import LoadingState from "../components/ui/LoadingState";
import EmptyState from "../components/ui/EmptyState";
import Toast from "../components/ui/Toast";

export default function Profile() {
    const navigate = useNavigate();
    const [profileUser, setProfileUser] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [editForm, setEditForm] = useState({ bio: "" });
    const [saving, setSaving] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '' });

    const showToast = (message) => {
        setToast({ show: true, message });
        setTimeout(() => setToast({ show: false, message: '' }), 3000);
    };

    const loadProfile = async () => {
        setLoading(true);
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const userId = urlParams.get('userId');
            
            if (!userId) {
                setLoading(false);
                return;
            }

            const [userData, allPosts, allLikes, allComments, allUsers] = await Promise.all([
                User.me(),
                Post.list(),
                Like.list(),
                Comment.list(),
                User.list()
            ]);

            setCurrentUser(userData);

            const targetUser = allUsers.find(u => u.id === userId);
            setProfileUser(targetUser);
            if (!targetUser) {
                setLoading(false);
                return;
            }

            const userPosts = allPosts.filter(p => p.created_by === targetUser.id).sort((a,b) => new Date(b.created_date) - new Date(a.created_date));

            const postsWithStats = userPosts.map(post => {
                const postLikes = allLikes.filter(like => like.post_id === post.id);
                const postComments = allComments.filter(comment => comment.post_id === post.id);
                return {
                    ...post,
                    likes: postLikes,
                    comments: postComments,
                    hasLiked: postLikes.some(like => like.created_by === userData.id)
                };
            });

            setPosts(postsWithStats);
            setEditForm({ bio: targetUser.bio || "" });

        } catch (error) {
            console.error("Error loading profile:", error);
            showToast("Failed to load profile.");
        }
        setLoading(false);
    };
    
    useEffect(() => {
        loadProfile();
    }, [window.location.search]);

    const handleSaveBio = async () => {
        setSaving(true);
        try {
            await User.updateMyUserData({ bio: editForm.bio });
            setProfileUser(prev => ({ ...prev, bio: editForm.bio }));
            setEditing(false);
            showToast("Bio updated successfully!");
        } catch (error) {
            console.error("Error saving bio:", error);
            showToast("Failed to update bio.");
        }
        setSaving(false);
    };

    const handleMessage = async () => {
        if (!currentUser || !profileUser || currentUser.id === profileUser.id) return;
        
        try {
            const conversations = await Conversation.list();
            const existingConversation = conversations.find(c => 
                c.participants.includes(currentUser.id) && c.participants.includes(profileUser.id)
            );

            if (existingConversation) {
                navigate(createPageUrl("Messages", `?conversationId=${existingConversation.id}`));
            } else {
                const newConversation = await Conversation.create({
                    participants: [currentUser.id, profileUser.id],
                    participant_names: [currentUser.full_name, profileUser.full_name],
                    last_message: `Started a conversation with ${profileUser.full_name}`,
                    last_message_at: new Date().toISOString()
                });
                navigate(createPageUrl("Messages", `?conversationId=${newConversation.id}`));
            }
        } catch (error) {
            console.error("Error starting conversation:", error);
            showToast("Could not start conversation.");
        }
    };

    const handleLikeToggle = async (post, hasLiked) => {
        try {
            if (hasLiked) {
                const like = post.likes.find(l => l.created_by === currentUser.id);
                if (like) await Like.delete(like.id);
            } else {
                await Like.create({ post_id: post.id });
            }
            loadProfile();
        } catch (error) {
            console.error("Error toggling like:", error);
            showToast("Something went wrong.");
        }
    };

    const isOwnProfile = currentUser && profileUser && currentUser.id === profileUser.id;

    if (loading) return <LoadingState />;
    if (!profileUser) return <div className="text-center py-16"><EmptyState icon={UserIcon} title="User not found" description="The profile you're looking for doesn't exist." /></div>;

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <AnimatePresence>{toast.show && <Toast message={toast.message} />}</AnimatePresence>
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-xl mb-8">
                <CardContent className="p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
                        <div className="flex-shrink-0 mb-6 md:mb-0">
                            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg"><span className="text-3xl font-bold text-white">{profileUser.full_name?.charAt(0)?.toUpperCase()}</span></div>
                        </div>
                        <div className="flex-1">
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                <div>
                                    <h1 className="text-3xl font-bold text-slate-900 mb-1">{profileUser.full_name}</h1>
                                    <p className="text-slate-600 mb-2">{profileUser.email}</p>
                                    <div className="flex items-center text-sm text-slate-500"><Calendar className="w-4 h-4 mr-1" />Joined {format(new Date(profileUser.created_date), "MMMM yyyy")}</div>
                                </div>
                                <div className="flex items-center space-x-2 mt-4 md:mt-0">
                                    {isOwnProfile ? (
                                        <Button variant="outline" onClick={() => setEditing(!editing)} className="rounded-xl"><Edit3 className="w-4 h-4 mr-2" />Edit Profile</Button>
                                    ) : (
                                        <Button onClick={handleMessage} className="rounded-xl bg-blue-600 hover:bg-blue-700"><Send className="w-4 h-4 mr-2" />Message</Button>
                                    )}
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-slate-900 mb-2">Bio</h3>
                                {editing ? (
                                    <div className="space-y-3">
                                        <Textarea value={editForm.bio} onChange={(e) => { if (e.target.value.length <= 300) setEditForm({ bio: e.target.value })}} placeholder="Tell us about yourself..." className="rounded-xl" rows={3}/>
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs text-slate-500">{editForm.bio.length}/300</span>
                                            <div className="space-x-2">
                                                <Button variant="ghost" size="sm" onClick={() => setEditing(false)} className="rounded-xl"><X className="w-4 h-4 mr-1" />Cancel</Button>
                                                <Button size="sm" onClick={handleSaveBio} disabled={saving} className="bg-blue-600 hover:bg-blue-700 rounded-xl">{saving ? 'Saving...' : <><Save className="w-4 h-4 mr-1" />Save</>}</Button>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-slate-700 leading-relaxed">{profileUser.bio || <span className="text-slate-500 italic">{isOwnProfile ? "Add a bio." : "No bio yet."}</span>}</p>
                                )}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-slate-900">{isOwnProfile ? "Your Posts" : `${profileUser.full_name?.split(' ')[0]}'s Posts`} ({posts.length})</h3>
                {posts.length === 0 ? (
                    <EmptyState icon={MessageCircle} title={isOwnProfile ? "You haven't posted yet" : "No posts yet"} description={isOwnProfile ? "Share your first thought!" : `${profileUser.full_name} hasn't posted anything.`} actionText={isOwnProfile ? "Create Post" : undefined} actionLink={isOwnProfile ? createPageUrl("CreatePost") : undefined} />
                ) : (
                    posts.map((post) => (
                        <PostCard key={post.id} post={post} onLikeToggle={handleLikeToggle} onCommentAdded={loadProfile} showToast={showToast} currentUser={currentUser} />
                    ))
                )}
            </div>
        </div>
    );
}