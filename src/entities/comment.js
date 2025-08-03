// Real Comment entity using Base44 API
class Comment {
    static API_BASE = 'https://app.base44.com/api/apps/688f9a19c92c0e29a5b46b13';
    static API_KEY = 'a8c3e5bad13444489b41f9bddd622cfd';

    static async list() {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Comment`, {
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch comments');
            }
            
            const data = await response.json();
            return data.data || [];
        } catch (error) {
            console.error('Error fetching comments:', error);
            // Fallback to mock data if API fails
            return [
                {
                    id: '1',
                    post_id: '1',
                    content: 'Great post! Thanks for sharing.',
                    author_name: 'Sarah Chen',
                    created_by: '2',
                    created_date: new Date(Date.now() - 3600000).toISOString()
                },
                {
                    id: '2',
                    post_id: '1',
                    content: 'I totally agree with this!',
                    author_name: 'Mike Johnson',
                    created_by: '3',
                    created_date: new Date(Date.now() - 1800000).toISOString()
                }
            ];
        }
    }

    static async create(data) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Comment`, {
                method: 'POST',
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error('Failed to create comment');
            }
            
            const result = await response.json();
            console.log('Created comment:', result);
            return result;
        } catch (error) {
            console.error('Error creating comment:', error);
            // Fallback to mock creation
            const newComment = {
                id: Date.now().toString(),
                ...data,
                created_by: '1',
                created_date: new Date().toISOString()
            };
            console.log('Created comment (mock):', newComment);
            return newComment;
        }
    }

    static async get(id) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Comment/${id}`, {
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch comment');
            }
            
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching comment:', error);
            const comments = await this.list();
            return comments.find(comment => comment.id === id);
        }
    }

    static async update(id, data) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Comment/${id}`, {
                method: 'PUT',
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error('Failed to update comment');
            }
            
            const result = await response.json();
            console.log('Updated comment:', result);
            return result;
        } catch (error) {
            console.error('Error updating comment:', error);
            throw error;
        }
    }

    static async delete(id) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Comment/${id}`, {
                method: 'DELETE',
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to delete comment');
            }
            
            console.log('Deleted comment:', id);
            return true;
        } catch (error) {
            console.error('Error deleting comment:', error);
            throw error;
        }
    }
}

export { Comment }; 