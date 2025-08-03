// Real Post entity using Base44 API
class Post {
    static API_BASE = 'https://app.base44.com/api/apps/688f9a19c92c0e29a5b46b13';
    static API_KEY = 'a8c3e5bad13444489b41f9bddd622cfd';

    static async list(sortBy = '-created_date') {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Post`, {
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch posts');
            }
            
            const data = await response.json();
            return data.data || [];
        } catch (error) {
            console.error('Error fetching posts:', error);
            // Fallback to mock data if API fails
            return [
                {
                    id: '1',
                    title: null,
                    content: 'hello\nNoting to sayyy',
                    author_name: 'Aiden Aiden',
                    created_by: '1',
                    created_date: new Date().toISOString(),
                    media_url: null,
                    media_type: null
                },
                {
                    id: '2',
                    title: null,
                    content: 'Just testing the app!',
                    author_name: 'Sarah Chen',
                    created_by: '2',
                    created_date: new Date(Date.now() - 180000).toISOString(),
                    media_url: null,
                    media_type: null
                }
            ];
        }
    }

    static async create(data) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Post`, {
                method: 'POST',
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error('Failed to create post');
            }
            
            const result = await response.json();
            console.log('Created post:', result);
            return result;
        } catch (error) {
            console.error('Error creating post:', error);
            // Fallback to mock creation
            const newPost = {
                id: Date.now().toString(),
                ...data,
                created_by: '1',
                created_date: new Date().toISOString()
            };
            console.log('Created post (mock):', newPost);
            return newPost;
        }
    }

    static async get(id) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Post/${id}`, {
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch post');
            }
            
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching post:', error);
            const posts = await this.list();
            return posts.find(post => post.id === id);
        }
    }

    static async update(id, data) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Post/${id}`, {
                method: 'PUT',
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error('Failed to update post');
            }
            
            const result = await response.json();
            console.log('Updated post:', result);
            return result;
        } catch (error) {
            console.error('Error updating post:', error);
            throw error;
        }
    }

    static async delete(id) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Post/${id}`, {
                method: 'DELETE',
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to delete post');
            }
            
            console.log('Deleted post:', id);
            return true;
        } catch (error) {
            console.error('Error deleting post:', error);
            throw error;
        }
    }
}

export { Post }; 