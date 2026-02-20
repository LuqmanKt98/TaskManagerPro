import React, { useEffect, useState } from 'react';
import { projectsApi } from '../api';
import type { Project } from '../types';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';

const STATUS_LABELS = ['Planning', 'In Progress', 'On Hold', 'Completed', 'Cancelled'];
const STATUS_BADGE: any[] = ['default', 'primary', 'warning', 'success', 'danger'];

type FormData = { name: string; description: string; startDate: string; endDate: string; status: number };
const emptyForm: FormData = { name: '', description: '', startDate: '', endDate: '', status: 0 };

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      setProjects(await projectsApi.getAll());
    } catch {
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setErrors({}); setModalOpen(true); };
  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({ name: p.name, description: p.description, startDate: p.startDate?.split('T')[0] || '', endDate: p.endDate?.split('T')[0] || '', status: p.status });
    setErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.startDate) e.startDate = 'Start date is required';
    if (!form.endDate) e.endDate = 'End date is required';
    return e;
  };

  const handleSave = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    try {
      if (editing) {
        const updated = await projectsApi.update(editing.id, form);
        setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
        toast.success('Project updated');
      } else {
        const created = await projectsApi.create(form);
        setProjects((prev) => [...prev, created]);
        toast.success('Project created');
      }
      setModalOpen(false);
    } catch {
      toast.error('Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this project?')) return;
    try {
      await projectsApi.delete(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      toast.success('Project deleted');
    } catch {
      toast.error('Failed to delete project');
    }
  };

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: key === 'status' ? Number(e.target.value) : e.target.value }));

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Projects</h1>
        <Button onClick={openCreate}><FiPlus /> New Project</Button>
      </div>

      {projects.length === 0 ? (
        <Card>
          <div className="empty-state">
            <p>No projects yet. Create your first project!</p>
          </div>
        </Card>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr><th>Name</th><th>Status</th><th>Progress</th><th>Tasks</th><th>End Date</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p.id}>
                  <td><strong>{p.name}</strong><br /><small className="text-muted">{p.description}</small></td>
                  <td><Badge variant={STATUS_BADGE[p.status]}>{STATUS_LABELS[p.status]}</Badge></td>
                  <td>
                    <div className="progress-bar"><div className="progress-fill" style={{ width: `${p.progress}%` }} /></div>
                    <span className="text-sm">{p.progress}%</span>
                  </td>
                  <td>{p.completedTasks}/{p.tasksCount}</td>
                  <td>{p.endDate ? new Date(p.endDate).toLocaleDateString() : '—'}</td>
                  <td>
                    <div className="action-btns">
                      <button className="icon-btn" onClick={() => openEdit(p)} title="Edit"><FiEdit2 /></button>
                      <button className="icon-btn icon-btn-danger" onClick={() => handleDelete(p.id)} title="Delete"><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Project' : 'New Project'}
        footer={
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} isLoading={saving}>{editing ? 'Save Changes' : 'Create Project'}</Button>
          </div>
        }
      >
        <div className="form-stack">
          <Input label="Project Name" value={form.name} onChange={set('name')} error={errors.name} />
          <div className="input-group">
            <label className="input-label">Description</label>
            <textarea className="input-field" rows={3} value={form.description} onChange={set('description')} />
          </div>
          <div className="form-row">
            <Input label="Start Date" type="date" value={form.startDate} onChange={set('startDate')} error={errors.startDate} />
            <Input label="End Date" type="date" value={form.endDate} onChange={set('endDate')} error={errors.endDate} />
          </div>
          <div className="input-group">
            <label className="input-label">Status</label>
            <select className="input-field" value={form.status} onChange={set('status')}>
              {STATUS_LABELS.map((l, i) => <option key={i} value={i}>{l}</option>)}
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
