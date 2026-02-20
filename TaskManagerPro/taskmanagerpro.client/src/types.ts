// ─── User & Auth ─────────────────────────────────────────────────────────────

export enum UserRole {
    Admin = 0,
    User = 1,
}

export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;
    createdAt: string;
    lastLoginAt?: string;
    isActive: boolean;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterCredentials {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export interface AuthResponse {
    token: string;
    user: User;
    expiresAt: string;
}

export interface ChangePasswordData {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
}

// ─── Projects ────────────────────────────────────────────────────────────────

export enum ProjectStatus {
    Planning = 0,
    InProgress = 1,
    OnHold = 2,
    Completed = 3,
    Cancelled = 4,
}

export interface Project {
    id: number;
    name: string;
    description: string;
    startDate: string;
    endDate: string;
    status: ProjectStatus;
    createdAt: string;
    tasksCount: number;
    completedTasks: number;
    progress: number;
}

// ─── Tasks ───────────────────────────────────────────────────────────────────

export enum TaskStatus {
    Todo = 0,
    InProgress = 1,
    InReview = 2,
    Done = 3,
    Cancelled = 4,
}

export enum TaskPriority {
    Low = 0,
    Medium = 1,
    High = 2,
    Critical = 3,
}

export interface Task {
    id: number;
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate: string;
    createdAt: string;
    projectId: number;
    project?: { id: number; name: string };
    assignedToUserId?: number | null;
    assignedToUser?: { id: number; firstName: string; lastName: string } | null;
    isCompleted: boolean;
    latestProgressPercentage: number;
}
