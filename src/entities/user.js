// Real User entity using Base44 API
class User {
    static API_BASE = 'https://app.base44.com/api/apps/688f9a19c92c0e29a5b46b13';
    static API_KEY = 'a8c3e5bad13444489b41f9bddd622cfd';

    static async me() {
        try {
            const userData = localStorage.getItem('user');
            if (userData) {
                const user = JSON.parse(userData);
                // Return a default user if the stored data is invalid
                return {
                    id: user.id || '1',
                    full_name: user.full_name || 'Aiden Aiden',
                    email: user.email || 'aiden@example.com',
                    avatar_url: user.avatar_url || null,
                    api_key: this.API_KEY
                };
            }
            return null;
        } catch (error) {
            console.error('Error getting user:', error);
            return null;
        }
    }

    static async login(email, password) {
        try {
            // For demo purposes, we'll simulate login
            // In a real app, you'd call the Base44 auth endpoint
            const mockUser = {
                id: '1',
                full_name: 'Aiden Aiden',
                email: email || 'aiden@example.com',
                avatar_url: null,
                api_key: this.API_KEY
            };
            
            localStorage.setItem('user', JSON.stringify(mockUser));
            console.log('User logged in successfully:', mockUser);
            return mockUser;
        } catch (error) {
            console.error('Login error:', error);
            throw new Error('Login failed');
        }
    }

    static async signup(email, password, fullName) {
        try {
            // For demo purposes, we'll simulate signup
            const mockUser = {
                id: Date.now().toString(),
                full_name: fullName || 'New User',
                email: email || 'user@example.com',
                avatar_url: null,
                api_key: this.API_KEY
            };
            
            localStorage.setItem('user', JSON.stringify(mockUser));
            console.log('User signed up successfully:', mockUser);
            return mockUser;
        } catch (error) {
            console.error('Signup error:', error);
            throw new Error('Signup failed');
        }
    }

    static async loginWithRedirect(redirectUrl) {
        // Redirect to login page
        window.location.href = '/login?redirect=' + encodeURIComponent(redirectUrl);
    }

    static async logout() {
        try {
            localStorage.removeItem('user');
            console.log('User logged out successfully');
            window.location.href = '/login';
        } catch (error) {
            console.error('Logout error:', error);
            // Force redirect even if there's an error
            window.location.href = '/login';
        }
    }

    static async isAuthenticated() {
        try {
            const user = await this.me();
            return user !== null;
        } catch (error) {
            console.error('Authentication check error:', error);
            return false;
        }
    }
}

export { User }; 