import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function EmptyState({ icon: Icon, title, description, actionText, actionLink }) {
    return (
        <div className="text-center py-16">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Icon className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">{title}</h3>
            <p className="text-slate-600 mb-6 max-w-md mx-auto">{description}</p>
            {actionText && actionLink && (
                <Link to={actionLink}>
                    <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl px-6 shadow-lg hover:shadow-xl transition-all duration-200">
                        {actionText}
                    </Button>
                </Link>
            )}
        </div>
    );
}