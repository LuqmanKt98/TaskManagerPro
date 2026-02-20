import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { projectsApi, tasksApi, usersApi } from '../api';
import { UserRole } from '../types';
import type { Project, Task } from '../types';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { FiFolderPlus, FiCheckSquare, FiUsers, FiActivity } from 'react-icons/fi';

export default function Home() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [userCount, setUserCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [p, t] = await Promise.all([projectsApi.getAll(), tasksApi.getAll()]);
        setProjects(p);
        setTasks(t);
        if (user?.role === UserRole.Admin) {
          const u = await usersApi.getAll();
          setUserCount(u.length);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const completedTasks = tasks.filter((t) => t.status === 3).length;
  const activeProjets = projects.filter((p) => p.status === 1).length;

  const stats = [
    { label: 'Total Projects', value: projects.length, icon: FiFolderPlus, color: 'var(--primary)' },
    { label: 'Active Projects', value: activeProjets, icon: FiActivity, color: 'var(--success)' },
    { label: 'My Tasks', value: tasks.length, icon: FiCheckSquare, color: 'var(--warning)' },
    { label: 'Completed Tasks', value: completedTasks, icon: FiCheckSquare, color: 'var(--info)' },
    ...(user?.role === UserRole.Admin
      ? [{ label: 'Total Users', value: userCount, icon: FiUsers, color: 'var(--danger)' }]
      : []),
  ];

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Good morning, {user?.firstName}! 👋</h1>
          <p className="text-muted">Here's what's happening with your projects today.</p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="stats-grid">
        {stats.map((s) => (
          <Card key={s.label} className="stat-card">
            <div className="stat-icon" style={{ color: s.color }}>
              <s.icon size={24} />
            </div>
            <div className="stat-info">
              <p className="stat-label">{s.label}</p>
              <p className="stat-value">{s.value}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent projects */}
      <div className="section">
        <h2 className="section-title">Recent Projects</h2>
        {projects.length === 0 ? (
          <p className="text-muted">No projects yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Tasks</th>
                </tr>
              </thead>
              <tbody>
                {projects.slice(0, 5).map((p) => (
                  <tr key={p.id}>
                    <td>{p.name}</td>
                    <td><Badge variant={statusBadge(p.status)}>{statusLabel(p.status)}</Badge></td>

                    <td>{p.completedTasks}/{p.tasksCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent tasks */}
      <div className="section">
        <h2 className="section-title">Recent Tasks</h2>
        {tasks.length === 0 ? (
          <p className="text-muted">No tasks yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="table">
              <thead>
                <tr><th>Title</th><th>Project</th><th>Priority</th><th>Status</th></tr>
              </thead>
              <tbody>
                {tasks.slice(0, 5).map((t) => (
                  <tr key={t.id}>
                    <td>{t.title}</td>
                    <td>{t.project?.name || '—'}</td>
                    <td><Badge variant={priorityBadge(t.priority)}>{priorityLabel(t.priority)}</Badge></td>
                    <td><Badge variant={taskStatusBadge(t.status)}>{taskStatusLabel(t.status)}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function statusBadge(s: number): any {
  return ['default', 'primary', 'warning', 'success', 'danger'][s] || 'default';
}
function statusLabel(s: number) {
  return ['Planning', 'In Progress', 'On Hold', 'Completed', 'Cancelled'][s] || 'Unknown';
}
function priorityBadge(p: number): any {
  return ['info', 'primary', 'warning', 'danger'][p] || 'default';
}
function priorityLabel(p: number) {
  return ['Low', 'Medium', 'High', 'Critical'][p] || 'Unknown';
}
function taskStatusBadge(s: number): any {
  return ['default', 'primary', 'warning', 'success', 'danger'][s] || 'default';
}
function taskStatusLabel(s: number) {
  return ['To Do', 'In Progress', 'In Review', 'Done', 'Cancelled'][s] || 'Unknown';
}
