import React, { useEffect, useState } from 'react';
import { projectsApi, tasksApi } from '../api';
import type { Project, Task } from '../types';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export default function Reports() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([projectsApi.getAll(), tasksApi.getAll()])
            .then(([p, t]) => { setProjects(p); setTasks(t); })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

    const overdueTasks = tasks.filter((t) => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 3 && t.status !== 4);
    const completedProjects = projects.filter((p) => p.status === 3);
    const activeProjects = projects.filter((p) => p.status === 1);

    return (
        <div className="page">
            <div className="page-header"><h1>Reports</h1></div>

            <div className="stats-grid">
                <Card className="stat-card">
                    <div className="stat-info"><p className="stat-label">Active Projects</p><p className="stat-value">{activeProjects.length}</p></div>
                </Card>
                <Card className="stat-card">
                    <div className="stat-info"><p className="stat-label">Completed Projects</p><p className="stat-value">{completedProjects.length}</p></div>
                </Card>
                <Card className="stat-card">
                    <div className="stat-info"><p className="stat-label">Overdue Tasks</p><p className="stat-value" style={{ color: overdueTasks.length > 0 ? 'var(--danger)' : undefined }}>{overdueTasks.length}</p></div>
                </Card>
                <Card className="stat-card">
                    <div className="stat-info"><p className="stat-label">Total Tasks</p><p className="stat-value">{tasks.length}</p></div>
                </Card>
            </div>

            {/* Project summary table */}
            <Card>
                <h2 className="card-title">Project Summary Report</h2>
                {projects.length === 0 ? <p className="text-muted">No projects yet.</p> : (
                    <div className="table-wrapper">
                        <table className="table">
                            <thead><tr><th>Project</th><th>Status</th><th>Progress</th><th>Tasks Done</th><th>End Date</th></tr></thead>
                            <tbody>
                                {projects.map((p) => (
                                    <tr key={p.id}>
                                        <td><strong>{p.name}</strong></td>
                                        <td><Badge variant={(['default', 'primary', 'warning', 'success', 'danger'] as any[])[p.status]}>{['Planning', 'In Progress', 'On Hold', 'Completed', 'Cancelled'][p.status]}</Badge></td>
                                        <td>
                                            <div className="progress-bar"><div className="progress-fill" style={{ width: `${p.progress}%` }} /></div>
                                            <span className="text-sm">{p.progress}%</span>
                                        </td>
                                        <td>{p.completedTasks} / {p.tasksCount}</td>
                                        <td>{p.endDate ? new Date(p.endDate).toLocaleDateString() : '—'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </Card>

            {/* Overdue tasks */}
            {overdueTasks.length > 0 && (
                <Card>
                    <h2 className="card-title" style={{ color: 'var(--danger)' }}>Overdue Tasks</h2>
                    <div className="table-wrapper">
                        <table className="table">
                            <thead><tr><th>Task</th><th>Project</th><th>Due Date</th><th>Priority</th></tr></thead>
                            <tbody>
                                {overdueTasks.map((t) => (
                                    <tr key={t.id}>
                                        <td>{t.title}</td>
                                        <td>{t.project?.name || '—'}</td>
                                        <td style={{ color: 'var(--danger)' }}>{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}</td>
                                        <td><Badge variant={(['info', 'primary', 'warning', 'danger'] as any[])[t.priority]}>{['Low', 'Medium', 'High', 'Critical'][t.priority]}</Badge></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}
        </div>
    );
}
