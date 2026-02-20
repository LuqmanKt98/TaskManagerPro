import React, { useEffect, useState } from 'react';
import { tasksApi, projectsApi, usersApi } from '../api';
import type { Task, Project, User } from '../types';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';

const TASK_STATUS_LABELS = ['To Do', 'In Progress', 'In Review', 'Done', 'Cancelled'];
const TASK_STATUS_BADGE: any[] = ['default', 'primary', 'warning', 'success', 'danger'];
const PRIORITY_LABELS = ['Low', 'Medium', 'High', 'Critical'];
const PRIORITY_BADGE: any[] = ['info', 'primary', 'warning', 'danger'];

type FormData = {
  title: string; description: string; status: number; priority: number;
  dueDate: string; projectId: number | ''; assignedToUserId: number | '';
};
const emptyForm: FormData = { title: '', description: '', status: 0, priority: 1, dueDate: '', projectId: '', assignedToUserId: '' };

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Task | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [filterStatus, setFilterStatus] = useState<number | ''>('');

  const load = async () => {
    try {
      const [t, p, u] = await Promise.all([tasksApi.getAll(), projectsApi.getAll(), usersApi.getForAssignment()]);
      setTasks(t); setProjects(p); setUsers(u);
    } catch { toast.error('Failed to load tasks'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setErrors({}); setModalOpen(true); };
  const openEdit = (t: Task) => {
    setEditing(t);
    setForm({
      title: t.title, description: t.description, status: t.status, priority: t.priority,
      dueDate: t.dueDate?.split('T')[0] || '', projectId: t.projectId, assignedToUserId: t.assignedToUserId || '',
    });
    setErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.projectId) e.projectId = 'Project is required';
    return e;
  };

  const handleSave = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    try {
      const payload = {
        ...form,
        projectId: Number(form.projectId),
        assignedToUserId: form.assignedToUserId === '' ? null : Number(form.assignedToUserId),
      };
      if (editing) {
        const updated = await tasksApi.update(editing.id, payload);
        setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
        toast.success('Task updated');
      } else {
        const created = await tasksApi.create(payload);
        setTasks((prev) => [...prev, created]);
        toast.success('Task created');
      }
      setModalOpen(false);
    } catch { toast.error('Failed to save task'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this task?')) return;
    try {
      await tasksApi.delete(id); setTasks((prev) => prev.filter((t) => t.id !== id));
      toast.success('Task deleted');
    } catch { toast.error('Failed to delete task'); }
  };

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: ['status', 'priority', 'projectId', 'assignedToUserId'].includes(key) ? (e.target.value === '' ? '' : Number(e.target.value)) : e.target.value }));

  const filtered = filterStatus === '' ? tasks : tasks.filter((t) => t.status === filterStatus);

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Tasks</h1>
        <Button onClick={openCreate}><FiPlus /> New Task</Button>
      </div>

      {/* Filter */}
      <div className="filter-bar">
        <label className="input-label">Filter by status:</label>
        <select className="input-field select-sm" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value === '' ? '' : Number(e.target.value))}>
          <option value="">All</option>
          {TASK_STATUS_LABELS.map((l, i) => <option key={i} value={i}>{l}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <Card><div className="empty-state"><p>No tasks found.</p></div></Card>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Title</th><th>Project</th><th>Assigned To</th><th>Priority</th><th>Status</th><th>Due Date</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td><strong>{t.title}</strong><br /><small className="text-muted">{t.description}</small></td>
                  <td>{t.project?.name || '—'}</td>
                  <td>{t.assignedToUser ? `${t.assignedToUser.firstName} ${t.assignedToUser.lastName}` : '—'}</td>
                  <td><Badge variant={PRIORITY_BADGE[t.priority]}>{PRIORITY_LABELS[t.priority]}</Badge></td>
                  <td><Badge variant={TASK_STATUS_BADGE[t.status]}>{TASK_STATUS_LABELS[t.status]}</Badge></td>
                  <td>{t.dueDate ? new Date(t.dueDate).toLocaleDateString() : '—'}</td>
                  <td>
                    <div className="action-btns">
                      <button className="icon-btn" onClick={() => openEdit(t)}><FiEdit2 /></button>
                      <button className="icon-btn icon-btn-danger" onClick={() => handleDelete(t.id)}><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Task' : 'New Task'}
        footer={
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} isLoading={saving}>{editing ? 'Save Changes' : 'Create Task'}</Button>
          </div>
        }
      >
        <div className="form-stack">
          <Input label="Title" value={form.title} onChange={set('title')} error={errors.title} />
          <div className="input-group">
            <label className="input-label">Description</label>
            <textarea className="input-field" rows={3} value={form.description} onChange={set('description')} />
          </div>
          <div className="form-row">
            <div className="input-group">
              <label className="input-label">Project *</label>
              <select className="input-field" value={form.projectId} onChange={set('projectId')}>
                <option value="">Select project...</option>
                {projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              {errors.projectId && <p className="input-error-msg">{errors.projectId}</p>}
            </div>
            <div className="input-group">
              <label className="input-label">Assigned To</label>
              <select className="input-field" value={form.assignedToUserId} onChange={set('assignedToUserId')}>
                <option value="">Unassigned</option>
                {users.map((u) => <option key={u.id} value={u.id}>{u.firstName} {u.lastName}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="input-group">
              <label className="input-label">Priority</label>
              <select className="input-field" value={form.priority} onChange={set('priority')}>
                {PRIORITY_LABELS.map((l, i) => <option key={i} value={i}>{l}</option>)}
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Status</label>
              <select className="input-field" value={form.status} onChange={set('status')}>
                {TASK_STATUS_LABELS.map((l, i) => <option key={i} value={i}>{l}</option>)}
              </select>
            </div>
          </div>
          <Input label="Due Date" type="date" value={form.dueDate} onChange={set('dueDate')} />
        </div>
      </Modal>
    </div>
  );
}
