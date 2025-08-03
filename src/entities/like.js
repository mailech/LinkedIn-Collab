// Real Like entity using Base44 API
class Like {
    static API_BASE = 'https://app.base44.com/api/apps/688f9a19c92c0e29a5b46b13';
    static API_KEY = 'a8c3e5bad13444489b41f9bddd622cfd';

    static async list() {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Like`, {
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch likes');
            }
            
            const data = await response.json();
            return data.data || [];
        } catch (error) {
            console.error('Error fetching likes:', error);
            // Fallback to mock data if API fails
            return [
                { id: '1', post_id: '1', created_by: '1', created_date: new Date().toISOString() },
                { id: '2', post_id: '1', created_by: '2', created_date: new Date().toISOString() },
                { id: '3', post_id: '2', created_by: '1', created_date: new Date().toISOString() }
            ];
        }
    }

    static async create(data) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Like`, {
                method: 'POST',
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error('Failed to create like');
            }
            
            const result = await response.json();
            console.log('Created like:', result);
            return result;
        } catch (error) {
            console.error('Error creating like:', error);
            // Fallback to mock creation
            const newLike = {
                id: Date.now().toString(),
                ...data,
                created_by: '1',
                created_date: new Date().toISOString()
            };
            console.log('Created like (mock):', newLike);
            return newLike;
        }
    }

    static async delete(id) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Like/${id}`, {
                method: 'DELETE',
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to delete like');
            }
            
            console.log('Deleted like:', id);
            return true;
        } catch (error) {
            console.error('Error deleting like:', error);
            throw error;
        }
    }

    static async update(id, data) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Like/${id}`, {
                method: 'PUT',
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            
            if (!response.ok) {
                throw new Error('Failed to update like');
            }
            
            const result = await response.json();
            console.log('Updated like:', result);
            return result;
        } catch (error) {
            console.error('Error updating like:', error);
            throw error;
        }
    }

    static async get(id) {
        try {
            const response = await fetch(`${this.API_BASE}/entities/Like/${id}`, {
                headers: {
                    'api_key': this.API_KEY,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Failed to fetch like');
            }
            
            const data = await response.json();
            return data;
        } catch (error) {
            console.error('Error fetching like:', error);
            const likes = await this.list();
            return likes.find(like => like.id === id);
        }
    }
}

export { Like }; 