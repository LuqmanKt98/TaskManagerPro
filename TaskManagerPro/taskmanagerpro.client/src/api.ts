import axios from 'axios';
import type {
    AuthResponse, LoginCredentials, RegisterCredentials,
    User, ChangePasswordData, Project, Task,
} from './types';

// ─── Axios instance ───────────────────────────────────────────────────────────

const client = axios.create({ baseURL: '/api' });

// Attach JWT to every request
client.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Redirect to login on 401
client.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(err);
    }
);

// ─── Auth API ─────────────────────────────────────────────────────────────────

export const authApi = {
    async login(data: LoginCredentials): Promise<AuthResponse> {
        const res = await client.post('/auth/login', data);
        return res.data;
    },
    async register(data: RegisterCredentials): Promise<AuthResponse> {
        const res = await client.post('/auth/register', data);
        return res.data;
    },
    async getCurrentUser(): Promise<User> {
        const res = await client.get('/auth/me');
        return res.data;
    },
    async changePassword(data: ChangePasswordData): Promise<void> {
        await client.post('/auth/change-password', data);
    },
    async updateProfile(data: { firstName: string; lastName: string; email: string }): Promise<User> {
        const res = await client.put('/auth/profile', data);
        return res.data;
    },
};

// ─── Users API (Admin only) ───────────────────────────────────────────────────

export const usersApi = {
    async getAll(): Promise<User[]> {
        const res = await client.get('/users');
        return res.data;
    },
    async create(data: { firstName: string; lastName: string; email: string; role: number }): Promise<User> {
        const res = await client.post('/users', { ...data, password: 'temp123' });
        return res.data;
    },
    async update(id: number, data: Partial<User>): Promise<User> {
        const res = await client.put(`/users/${id}`, data);
        return res.data;
    },
    async delete(id: number): Promise<void> {
        await client.delete(`/users/${id}`);
    },
    async toggleStatus(id: number): Promise<{ isActive: boolean }> {
        const res = await client.post(`/users/${id}/toggle-status`);
        return res.data;
    },
    async resetPassword(id: number, newPassword: string): Promise<void> {
        await client.post(`/users/${id}/reset-password`, { newPassword });
    },
    async getForAssignment(): Promise<User[]> {
        const res = await client.get('/users/for-assignment');
        return res.data;
    },
};

// ─── Projects API ─────────────────────────────────────────────────────────────

export const projectsApi = {
    async getAll(): Promise<Project[]> {
        const res = await client.get('/projects');
        return res.data;
    },
    async create(data: Partial<Project>): Promise<Project> {
        const res = await client.post('/projects', data);
        return res.data;
    },
    async update(id: number, data: Partial<Project>): Promise<Project> {
        const res = await client.put(`/projects/${id}`, data);
        return res.data;
    },
    async delete(id: number): Promise<void> {
        await client.delete(`/projects/${id}`);
    },
};

// ─── Tasks API ────────────────────────────────────────────────────────────────

export const tasksApi = {
    async getAll(): Promise<Task[]> {
        const res = await client.get('/tasks');
        return res.data;
    },
    async create(data: Partial<Task>): Promise<Task> {
        const res = await client.post('/tasks', data);
        return res.data;
    },
    async update(id: number, data: Partial<Task>): Promise<Task> {
        const res = await client.put(`/tasks/${id}`, data);
        return res.data;
    },
    async delete(id: number): Promise<void> {
        await client.delete(`/tasks/${id}`);
    },
    async updateStatus(id: number, status: number): Promise<void> {
        await client.put(`/tasks/${id}/status`, { status });
    },
};

// ─── Dashboard API ────────────────────────────────────────────────────────────

export const dashboardApi = {
    async getAdminStats(): Promise<any> {
        const res = await client.get('/dashboard/admin-stats');
        return res.data;
    },
    async getUserStats(): Promise<any> {
        const res = await client.get('/dashboard/user-stats');
        return res.data;
    },
};
