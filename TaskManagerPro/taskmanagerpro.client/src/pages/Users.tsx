import React, { useEffect, useState } from 'react';
import { usersApi } from '../api';
import type { User } from '../types';
import { UserRole } from '../types';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { FiPlus, FiEdit2, FiTrash2, FiKey, FiToggleLeft, FiToggleRight } from 'react-icons/fi';
import { toast } from 'react-toastify';

type CreateForm = { firstName: string; lastName: string; email: string; role: number };
const emptyForm: CreateForm = { firstName: '', lastName: '', email: '', role: UserRole.User };

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [form, setForm] = useState<CreateForm>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [resetUserId, setResetUserId] = useState<number | null>(null);
  const [newPassword, setNewPassword] = useState('');

  const load = async () => {
    try { setUsers(await usersApi.getAll()); }
    catch { toast.error('Failed to load users'); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setErrors({}); setModalOpen(true); };
  const openEdit = (u: User) => {
    setEditing(u);
    setForm({ firstName: u.firstName, lastName: u.lastName, email: u.email, role: u.role });
    setErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.firstName) e.firstName = 'First name is required';
    if (!form.lastName) e.lastName = 'Last name is required';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    return e;
  };

  const handleSave = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSaving(true);
    try {
      if (editing) {
        const updated = await usersApi.update(editing.id, form);
        setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
        toast.success('User updated');
      } else {
        const created = await usersApi.create(form);
        setUsers((prev) => [...prev, created]);
        toast.success('User created');
      }
      setModalOpen(false);
    } catch { toast.error('Failed to save user'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this user?')) return;
    try {
      await usersApi.delete(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      toast.success('User deleted');
    } catch { toast.error('Failed to delete user'); }
  };

  const handleToggleStatus = async (id: number) => {
    try {
      const res = await usersApi.toggleStatus(id);
      setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, isActive: res.isActive } : u)));
      toast.success('Status updated');
    } catch { toast.error('Failed to update status'); }
  };

  const handleResetPassword = async () => {
    if (!resetUserId || newPassword.length < 8) { toast.error('Please enter a password (min 8 chars)'); return; }
    try {
      await usersApi.resetPassword(resetUserId, newPassword);
      toast.success('Password reset');
      setResetUserId(null); setNewPassword('');
    } catch { toast.error('Failed to reset password'); }
  };

  const set = (key: keyof CreateForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: key === 'role' ? Number(e.target.value) : e.target.value }));

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Users</h1>
        <Button onClick={openCreate}><FiPlus /> New User</Button>
      </div>

      {users.length === 0 ? (
        <Card><div className="empty-state"><p>No users found.</p></div></Card>
      ) : (
        <div className="table-wrapper">
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Last Login</th><th>Actions</th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.firstName} {u.lastName}</td>
                  <td>{u.email}</td>
                  <td><Badge variant={u.role === UserRole.Admin ? 'danger' : 'primary'}>{u.role === UserRole.Admin ? 'Admin' : 'User'}</Badge></td>
                  <td><Badge variant={u.isActive ? 'success' : 'default'}>{u.isActive ? 'Active' : 'Inactive'}</Badge></td>
                  <td>{u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleDateString() : 'Never'}</td>
                  <td>
                    <div className="action-btns">
                      <button className="icon-btn" onClick={() => openEdit(u)} title="Edit"><FiEdit2 /></button>
                      <button className="icon-btn" onClick={() => handleToggleStatus(u.id)} title="Toggle status">
                        {u.isActive ? <FiToggleRight /> : <FiToggleLeft />}
                      </button>
                      <button className="icon-btn" onClick={() => { setResetUserId(u.id); setNewPassword(''); }} title="Reset password"><FiKey /></button>
                      <button className="icon-btn icon-btn-danger" onClick={() => handleDelete(u.id)} title="Delete"><FiTrash2 /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create / Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit User' : 'New User'}
        footer={
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} isLoading={saving}>{editing ? 'Save Changes' : 'Create User'}</Button>
          </div>
        }
      >
        <div className="form-stack">
          <div className="form-row">
            <Input label="First Name" value={form.firstName} onChange={set('firstName')} error={errors.firstName} />
            <Input label="Last Name" value={form.lastName} onChange={set('lastName')} error={errors.lastName} />
          </div>
          <Input label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} />
          <div className="input-group">
            <label className="input-label">Role</label>
            <select className="input-field" value={form.role} onChange={set('role')}>
              <option value={UserRole.User}>User</option>
              <option value={UserRole.Admin}>Admin</option>
            </select>
          </div>
          {!editing && <p className="text-sm text-muted">A default password will be set to <code>temp123</code>. Ask the user to change it on first login.</p>}
        </div>
      </Modal>

      {/* Reset Password Modal */}
      <Modal isOpen={resetUserId !== null} onClose={() => setResetUserId(null)} title="Reset Password"
        footer={
          <div className="modal-actions">
            <Button variant="secondary" onClick={() => setResetUserId(null)}>Cancel</Button>
            <Button onClick={handleResetPassword}>Reset Password</Button>
          </div>
        }
      >
        <Input label="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Min. 8 characters" />
      </Modal>
    </div>
  );
}
