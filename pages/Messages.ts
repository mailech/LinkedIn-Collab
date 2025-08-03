import React, { useState, useEffect, useCallback } from 'react';
import { Conversation, Message, User } from '@/entities/all';
import { useLocation, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Send, Search, MessageSquare, ArrowLeft, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AnimatePresence, motion } from "framer-motion";
import { format } from 'date-fns';

import LoadingState from '../components/ui/LoadingState';

const ConversationItem = ({ conv, onClick, isActive, currentUser }) => {
    const otherParticipantName = conv.participant_names.find(name => name !== currentUser.full_name);
    return (
        <button onClick={() => onClick(conv.id)} className={`w-full text-left p-3 rounded-xl flex items-center space-x-3 transition-colors ${isActive ? 'bg-blue-100' : 'hover:bg-slate-100'}`}>
            <div className="w-10 h-10 bg-slate-200 rounded-full flex-shrink-0 flex items-center justify-center"><span className="font-medium text-slate-700">{otherParticipantName?.charAt(0).toUpperCase()}</span></div>
            <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 truncate">{otherParticipantName}</p>
                <p className="text-sm text-slate-500 truncate">{conv.last_message}</p>
            </div>
            <span className="text-xs text-slate-400 flex-shrink-0">{format(new Date(conv.last_message_at), 'p')}</span>
        </button>
    );
};

const MessageItem = ({ msg, isCurrentUser }) => (
    <div className={`flex items-end space-x-2 ${isCurrentUser ? 'justify-end' : ''}`}>
        <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${isCurrentUser ? 'bg-blue-600 text-white rounded-br-lg' : 'bg-slate-200 text-slate-800 rounded-bl-lg'}`}>
            <p>{msg.content}</p>
        </div>
    </div>
);

export default function Messages() {
    const navigate = useNavigate();
    const location = useLocation();

    const [conversations, setConversations] = useState([]);
    const [messages, setMessages] = useState([]);
    const [activeConversationId, setActiveConversationId] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const user = await User.me();
            setCurrentUser(user);
            const convs = await Conversation.filter({ participants: user.id }, '-last_message_at');
            setConversations(convs);

            const urlParams = new URLSearchParams(location.search);
            const conversationIdFromUrl = urlParams.get('conversationId');

            if (conversationIdFromUrl) {
                setActiveConversationId(conversationIdFromUrl);
            } else if (convs.length > 0) {
                setActiveConversationId(convs[0].id);
            }
        } catch (e) { console.error(e); }
        setLoading(false);
    }, [location.search]);

    useEffect(() => { loadData(); }, [loadData]);

    useEffect(() => {
        const fetchMessages = async () => {
            if (activeConversationId) {
                const msgs = await Message.filter({ conversation_id: activeConversationId }, "created_date");
                setMessages(msgs);
            } else {
                setMessages([]);
            }
        };
        fetchMessages();
    }, [activeConversationId]);

    const handleSendMessage = async () => {
        if (!newMessage.trim() || !activeConversationId || !currentUser) return;
        
        try {
            await Message.create({
                conversation_id: activeConversationId,
                content: newMessage,
                sender_id: currentUser.id,
            });
            // Also update conversation's last message
            await Conversation.update(activeConversationId, {
                last_message: newMessage,
                last_message_at: new Date().toISOString()
            });

            setNewMessage('');
            // Refetch messages and conversations to update UI
            const msgs = await Message.filter({ conversation_id: activeConversationId }, "created_date");
            setMessages(msgs);
            const convs = await Conversation.filter({ participants: currentUser.id }, '-last_message_at');
            setConversations(convs);

        } catch (error) { console.error("Error sending message:", error); }
    };
    
    const handleConversationSelect = (id) => {
        setActiveConversationId(id);
        navigate(createPageUrl("Messages", `?conversationId=${id}`));
    }
    
    if (loading) return <LoadingState />;

    return (
        <div className="max-w-6xl mx-auto h-[calc(100vh-11rem)] md:h-[calc(100vh-6rem)] py-4 px-4">
            <div className="flex h-full bg-white/60 backdrop-blur-sm border-white/20 shadow-xl rounded-2xl">
                {/* Sidebar */}
                <aside className={`w-full md:w-1/3 lg:w-1/4 border-r border-slate-200/50 p-4 flex-col ${activeConversationId && 'hidden md:flex'}`}>
                    <h1 className="text-2xl font-bold text-slate-900 mb-4">Messages</h1>
                    <div className="relative mb-4">
                        <Input placeholder="Search messages..." className="pl-9 rounded-xl"/>
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    </div>
                    <div className="flex-1 overflow-y-auto space-y-2 -mr-2 pr-2">
                        {conversations.map(conv => (
                            <ConversationItem key={conv.id} conv={conv} onClick={handleConversationSelect} isActive={conv.id === activeConversationId} currentUser={currentUser} />
                        ))}
                    </div>
                </aside>
                {/* Main Content */}
                <main className={`w-full flex-col ${!activeConversationId && 'hidden md:flex'}`}>
                    {activeConversationId && currentUser ? (
                        <>
                            <header className="p-4 border-b border-slate-200/50 flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <Button onClick={() => setActiveConversationId(null)} variant="ghost" size="icon" className="md:hidden"><ArrowLeft className="w-5 h-5"/></Button>
                                    <p className="font-semibold">{conversations.find(c=>c.id === activeConversationId)?.participant_names.find(n => n !== currentUser.full_name)}</p>
                                </div>
                                <Button variant="ghost" size="icon"><MoreVertical className="w-5 h-5"/></Button>
                            </header>
                            <div className="flex-1 p-6 overflow-y-auto space-y-4">
                                <AnimatePresence>
                                {messages.map(msg => (
                                    <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                                    <MessageItem msg={msg} isCurrentUser={msg.sender_id === currentUser.id} />
                                    </motion.div>
                                ))}
                                </AnimatePresence>
                            </div>
                            <div className="p-4 border-t border-slate-200/50">
                                <div className="flex items-center space-x-3">
                                    <Input value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Type a message..." className="flex-1 rounded-xl bg-slate-100 border-none"/>
                                    <Button onClick={handleSendMessage} size="icon" className="bg-blue-600 hover:bg-blue-700 rounded-full w-10 h-10"><Send className="w-5 h-5" /></Button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                            <MessageSquare className="w-16 h-16 text-slate-300 mb-4" />
                            <h2 className="text-xl font-semibold text-slate-800">Select a conversation</h2>
                            <p className="text-slate-500">Choose from your existing conversations, or start a new one from a user's profile.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}