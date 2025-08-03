import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../../utils';

export default function EmptyState({ icon: Icon, title, description, actionText, actionLink }) {
    return (
        <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Icon className="w-8 h-8 text-slate-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">{description}</p>
            {actionText && actionLink && (
                <Link 
                    to={actionLink}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    {actionText}
                </Link>
            )}
        </div>
    );
} 