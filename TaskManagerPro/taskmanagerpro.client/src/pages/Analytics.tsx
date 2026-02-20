import React, { useEffect, useState } from 'react';
import { projectsApi, tasksApi } from '../api';
import type { Project, Task } from '../types';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export default function Analytics() {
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

    // Compute stats
    const byStatus = [0, 1, 2, 3, 4].map((s) => ({ label: ['Planning', 'In Progress', 'On Hold', 'Completed', 'Cancelled'][s], count: projects.filter((p) => p.status === s).length }));
    const tasksByPriority = [0, 1, 2, 3].map((p) => ({ label: ['Low', 'Medium', 'High', 'Critical'][p], count: tasks.filter((t) => t.priority === p).length }));
    const completedTasks = tasks.filter((t) => t.status === 3).length;
    const completionRate = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

    return (
        <div className="page">
            <div className="page-header"><h1>Analytics</h1></div>

            <div className="stats-grid">
                <Card className="stat-card">
                    <div className="stat-info">
                        <p className="stat-label">Total Projects</p>
                        <p className="stat-value">{projects.length}</p>
                    </div>
                </Card>
                <Card className="stat-card">
                    <div className="stat-info">
                        <p className="stat-label">Total Tasks</p>
                        <p className="stat-value">{tasks.length}</p>
                    </div>
                </Card>
                <Card className="stat-card">
                    <div className="stat-info">
                        <p className="stat-label">Task Completion Rate</p>
                        <p className="stat-value">{completionRate}%</p>
                    </div>
                </Card>
                <Card className="stat-card">
                    <div className="stat-info">
                        <p className="stat-label">Completed Tasks</p>
                        <p className="stat-value">{completedTasks}</p>
                    </div>
                </Card>
            </div>

            <div className="two-col">
                <Card>
                    <h2 className="card-title">Projects by Status</h2>
                    <div className="bar-chart">
                        {byStatus.map(({ label, count }) => (
                            <div key={label} className="bar-row">
                                <span className="bar-label">{label}</span>
                                <div className="bar-track">
                                    <div className="bar-fill" style={{ width: projects.length ? `${(count / projects.length) * 100}%` : '0%' }} />
                                </div>
                                <span className="bar-count">{count}</span>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card>
                    <h2 className="card-title">Tasks by Priority</h2>
                    <div className="bar-chart">
                        {tasksByPriority.map(({ label, count }) => (
                            <div key={label} className="bar-row">
                                <span className="bar-label">{label}</span>
                                <div className="bar-track">
                                    <div className="bar-fill bar-fill-alt" style={{ width: tasks.length ? `${(count / tasks.length) * 100}%` : '0%' }} />
                                </div>
                                <span className="bar-count">{count}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Progress overview per project */}
            <Card>
                <h2 className="card-title">Project Progress</h2>
                {projects.length === 0 ? <p className="text-muted">No projects yet.</p> : (
                    <div className="form-stack">
                        {projects.map((p) => (
                            <div key={p.id} className="progress-row">
                                <div className="progress-row-header">
                                    <span>{p.name}</span>
                                    <Badge variant={['default', 'primary', 'warning', 'success', 'danger'][p.status] as any}>
                                        {['Planning', 'In Progress', 'On Hold', 'Completed', 'Cancelled'][p.status]}
                                    </Badge>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: `${p.progress}%` }} />
                                </div>
                                <span className="text-sm text-muted">{p.progress}% — {p.completedTasks}/{p.tasksCount} tasks</span>
                            </div>
                        ))}
                    </div>
                )}
            </Card>
        </div>
    );
}
