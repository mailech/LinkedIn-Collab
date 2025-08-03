import React from 'react';
import { MessageCircle } from 'lucide-react';
import EmptyState from '../components/ui/empty-state';

export default function Messages() {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-slate-900 mb-4">Messages</h2>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    Connect with other users through private messages.
                </p>
            </div>
            
            <EmptyState 
                icon={MessageCircle}
                title="No messages yet"
                description="Start a conversation with other users to see your messages here."
                actionText="Browse Users"
            />
        </div>
    );
} 