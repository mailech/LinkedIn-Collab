export const createPageUrl = (pageName, queryString = '') => {
    const baseUrls = {
        'Home': '/',
        'Messages': '/messages',
        'Profile': '/profile',
        'CreatePost': '/create-post',
        'PostDetail': '/post',
        'Login': '/login',
        'Signup': '/signup'
    };
    
    const baseUrl = baseUrls[pageName] || '/';
    return queryString ? `${baseUrl}${queryString}` : baseUrl;
};

export const cn = (...classes) => {
    return classes.filter(Boolean).join(' ');
};

// Simple date formatting function to replace date-fns
export const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
        if (diffInHours < 1) {
            const diffInMinutes = Math.floor((now - date) / (1000 * 60));
            return `${diffInMinutes} minutes ago`;
        }
        return `${Math.floor(diffInHours)} hours ago`;
    } else if (diffInHours < 48) {
        return 'Yesterday';
    } else {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }
}; 