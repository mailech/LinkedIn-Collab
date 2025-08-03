import React, { useState, useEffect } from 'react';
import { User } from '../entities/all';
import { Post } from '../entities/all';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import PostCard from '../components/feed/PostCard';
import LoadingState from '../components/ui/loading-state';
import { Edit, Save, X, User as UserIcon, Mail, MapPin, Calendar } from 'lucide-react';

export default function Profile() {
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        full_name: '',
        email: '',
        description: '',
        location: '',
        website: ''
    });

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const userData = await User.me();
                const userPosts = await Post.list();
                setUser(userData);
                setPosts(userPosts.filter(post => post.created_by === userData.id));
                
                // Initialize edit form with current user data
                setEditForm({
                    full_name: userData.full_name || '',
                    email: userData.email || '',
                    description: userData.description || '',
                    location: userData.location || '',
                    website: userData.website || ''
                });
            } catch (error) {
                console.error('Error loading profile:', error);
            }
            setLoading(false);
        };
        loadProfile();
    }, []);

    const handleEditToggle = () => {
        if (isEditing) {
            // Cancel editing - reset form
            setEditForm({
                full_name: user.full_name || '',
                email: user.email || '',
                description: user.description || '',
                location: user.location || '',
                website: user.website || ''
            });
        }
        setIsEditing(!isEditing);
    };

    const handleSaveProfile = async () => {
        try {
            // In a real app, you'd call an API to update the user
            const updatedUser = {
                ...user,
                ...editForm
            };
            
            // Update localStorage with new user data
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setUser(updatedUser);
            setIsEditing(false);
            
            console.log('Profile updated successfully:', updatedUser);
        } catch (error) {
            console.error('Error updating profile:', error);
        }
    };

    const handleInputChange = (field, value) => {
        setEditForm(prev => ({
            ...prev,
            [field]: value
        }));
    };

    if (loading) {
        return <LoadingState />;
    }

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Profile Header */}
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg mb-8">
                <CardContent className="p-8">
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center space-x-4">
                            <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center">
                                <span className="text-3xl font-bold text-white">
                                    {user?.full_name?.charAt(0)?.toUpperCase()}
                                </span>
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold text-slate-900 mb-2">{user?.full_name}</h2>
                                <p className="text-lg text-slate-600 flex items-center">
                                    <Mail className="w-4 h-4 mr-2" />
                                    {user?.email}
                                </p>
                            </div>
                        </div>
                        <Button
                            onClick={handleEditToggle}
                            variant={isEditing ? "outline" : "default"}
                            className="flex items-center space-x-2"
                        >
                            {isEditing ? (
                                <>
                                    <X className="w-4 h-4" />
                                    Cancel
                                </>
                            ) : (
                                <>
                                    <Edit className="w-4 h-4" />
                                    Edit Profile
                                </>
                            )}
                        </Button>
                    </div>

                    {/* Profile Details */}
                    <div className="space-y-4">
                        {user?.description && (
                            <div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">About</h3>
                                {isEditing ? (
                                    <textarea
                                        value={editForm.description}
                                        onChange={(e) => handleInputChange('description', e.target.value)}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                        rows={3}
                                        placeholder="Tell us about yourself..."
                                        maxLength={500}
                                    />
                                ) : (
                                    <p className="text-slate-700 leading-relaxed">{user.description}</p>
                                )}
                            </div>
                        )}

                        {isEditing && !user?.description && (
                            <div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-2">About</h3>
                                <textarea
                                    value={editForm.description}
                                    onChange={(e) => handleInputChange('description', e.target.value)}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                    rows={3}
                                    placeholder="Tell us about yourself..."
                                    maxLength={500}
                                />
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {user?.location && (
                                <div className="flex items-center text-slate-600">
                                    <MapPin className="w-4 h-4 mr-2" />
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            value={editForm.location}
                                            onChange={(e) => handleInputChange('location', e.target.value)}
                                            className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Your location"
                                        />
                                    ) : (
                                        <span>{user.location}</span>
                                    )}
                                </div>
                            )}

                            {isEditing && !user?.location && (
                                <div className="flex items-center text-slate-600">
                                    <MapPin className="w-4 h-4 mr-2" />
                                    <input
                                        type="text"
                                        value={editForm.location}
                                        onChange={(e) => handleInputChange('location', e.target.value)}
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Your location"
                                    />
                                </div>
                            )}

                            {user?.website && (
                                <div className="flex items-center text-slate-600">
                                    <UserIcon className="w-4 h-4 mr-2" />
                                    {isEditing ? (
                                        <input
                                            type="url"
                                            value={editForm.website}
                                            onChange={(e) => handleInputChange('website', e.target.value)}
                                            className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Your website"
                                        />
                                    ) : (
                                        <a href={user.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                                            {user.website}
                                        </a>
                                    )}
                                </div>
                            )}

                            {isEditing && !user?.website && (
                                <div className="flex items-center text-slate-600">
                                    <UserIcon className="w-4 h-4 mr-2" />
                                    <input
                                        type="url"
                                        value={editForm.website}
                                        onChange={(e) => handleInputChange('website', e.target.value)}
                                        className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Your website"
                                    />
                                </div>
                            )}
                        </div>

                        {isEditing && (
                            <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
                                <Button onClick={handleSaveProfile} className="bg-blue-600 hover:bg-blue-700">
                                    <Save className="w-4 h-4 mr-2" />
                                    Save Changes
                                </Button>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Posts Section */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-slate-900">Your Posts</h3>
                    <div className="flex items-center text-sm text-slate-500">
                        <Calendar className="w-4 h-4 mr-1" />
                        {posts.length} post{posts.length !== 1 ? 's' : ''}
                    </div>
                </div>
                
                {posts.length === 0 ? (
                    <Card className="bg-white/60 backdrop-blur-sm border-white/20">
                        <CardContent className="p-8 text-center">
                            <p className="text-slate-600 mb-4">You haven't created any posts yet.</p>
                            <Button onClick={() => window.location.href = '/create-post'} className="bg-blue-600 hover:bg-blue-700">
                                Create Your First Post
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-6">
                        {posts.map((post) => (
                            <PostCard 
                                key={post.id} 
                                post={post}
                                onLikeToggle={() => {}}
                                showToast={() => {}}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
} 