import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "./utils";
import { Home, Plus, User, LogOut, MessageCircle, Send } from "lucide-react";
import { Button } from "./components/ui/button";
import { User as UserEntity } from "./entities/user";

export default function Layout({ children, currentPageName }) {
    const location = useLocation();
    const [user, setUser] = React.useState(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const loadUser = async () => {
            try {
                const currentUser = await UserEntity.me();
                setUser(currentUser);
            } catch (error) {
                console.error('Error loading user:', error);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        loadUser();
    }, []);

    const handleLogout = async () => {
        try {
            await UserEntity.logout();
        } catch (error) {
            console.error('Logout error:', error);
            // Force redirect even if logout fails
            window.location.href = '/login';
        }
    };

    // Show loading state while user is being loaded
    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-slate-600">Loading...</p>
                </div>
            </div>
        );
    }

    // If no user is loaded, redirect to login
    if (!user) {
        window.location.href = '/login';
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200/50 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                                <MessageCircle className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-2xl font-bold text-slate-900">Pulse</h1>
                        </div>

                        <nav className="hidden md:flex items-center space-x-1">
                            <Link to={createPageUrl("Home")}>
                                <Button 
                                    variant={location.pathname === createPageUrl("Home") ? "default" : "ghost"}
                                    className="rounded-xl"
                                >
                                    <Home className="w-4 h-4 mr-2" />
                                    Home
                                </Button>
                            </Link>
                            <Link to={createPageUrl("Messages")}>
                                <Button 
                                    variant={location.pathname === createPageUrl("Messages") ? "default" : "ghost"}
                                    className="rounded-xl"
                                >
                                    <Send className="w-4 h-4 mr-2" />
                                    Messages
                                </Button>
                            </Link>
                            <Link to={createPageUrl("Profile", `?userId=${user?.id || '1'}`)}>
                                <Button 
                                    variant={location.pathname.startsWith(createPageUrl("Profile")) ? "default" : "ghost"}
                                    className="rounded-xl"
                                >
                                    <User className="w-4 h-4 mr-2" />
                                    Profile
                                </Button>
                            </Link>
                        </nav>

                        <div className="flex items-center space-x-3">
                             <Link to={createPageUrl("CreatePost")}>
                                <Button 
                                    className="rounded-xl bg-blue-600 hover:bg-blue-700 shadow-sm hover:shadow-md transition-shadow"
                                >
                                    <Plus className="w-4 h-4 mr-2" />
                                    Create
                                </Button>
                            </Link>
                            <Button 
                                variant="ghost" 
                                size="icon"
                                onClick={handleLogout}
                                className="rounded-xl text-slate-600 hover:text-slate-900"
                            >
                                <LogOut className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Navigation */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-slate-200/50 z-50">
                <div className="flex items-center justify-around py-2">
                    <Link to={createPageUrl("Home")}>
                        <Button 
                            variant="ghost" 
                            size="sm"
                            className={`flex flex-col items-center py-3 px-4 rounded-xl ${
                                location.pathname === createPageUrl("Home") ? 'text-blue-600' : 'text-slate-600'
                            }`}
                        >
                            <Home className="w-5 h-5 mb-1" />
                        </Button>
                    </Link>
                     <Link to={createPageUrl("Messages")}>
                        <Button 
                            variant="ghost" 
                            size="sm"
                            className={`flex flex-col items-center py-3 px-4 rounded-xl ${
                                location.pathname === createPageUrl("Messages") ? 'text-blue-600' : 'text-slate-600'
                            }`}
                        >
                            <Send className="w-5 h-5 mb-1" />
                        </Button>
                    </Link>
                    <Link to={createPageUrl("CreatePost")}>
                        <Button 
                            variant="ghost" 
                            size="icon"
                            className="w-16 h-12 bg-blue-600 text-white rounded-2xl shadow-lg -translate-y-4"
                        >
                            <Plus className="w-6 h-6" />
                        </Button>
                    </Link>
                    <Link to={createPageUrl("Profile", `?userId=${user?.id || '1'}`)}>
                        <Button 
                            variant="ghost" 
                            size="sm"
                            className={`flex flex-col items-center py-3 px-4 rounded-xl ${
                                location.pathname.startsWith(createPageUrl("Profile")) ? 'text-blue-600' : 'text-slate-600'
                            }`}
                        >
                            <User className="w-5 h-5 mb-1" />
                        </Button>
                    </Link>
                     <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={handleLogout}
                        className="flex flex-col items-center py-3 px-4 rounded-xl text-slate-600"
                    >
                        <LogOut className="w-5 h-5 mb-1" />
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <main className="pb-24 md:pb-8">
                {children}
            </main>
        </div>
    );
} 