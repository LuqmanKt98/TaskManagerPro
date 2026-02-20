import React, { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiEdit3, FiX, FiCheck, FiMapPin } from 'react-icons/fi';

interface Project {
    id: number;
    name: string;
}

interface Note {
    id: number;
    title: string;
    content: string;
    color: number; // 0=Yellow,1=Blue,2=Green,3=Pink,4=Purple,5=Orange
    isPinned: boolean;
    createdAt: string;
    updatedAt: string;
    projectId: number | null;
    projectName: string | null;
}

const COLOR_CLASSES: Record<number, { bg: string; border: string; header: string }> = {
    0: { bg: 'bg-yellow-50', border: 'border-yellow-200', header: 'bg-yellow-100' },
    1: { bg: 'bg-blue-50', border: 'border-blue-200', header: 'bg-blue-100' },
    2: { bg: 'bg-green-50', border: 'border-green-200', header: 'bg-green-100' },
    3: { bg: 'bg-pink-50', border: 'border-pink-200', header: 'bg-pink-100' },
    4: { bg: 'bg-purple-50', border: 'border-purple-200', header: 'bg-purple-100' },
    5: { bg: 'bg-orange-50', border: 'border-orange-200', header: 'bg-orange-100' },
};

const COLOR_NAMES = ['Yellow', 'Blue', 'Green', 'Pink', 'Purple', 'Orange'];
const COLOR_SWATCHES = [
    'bg-yellow-400',
    'bg-blue-400',
    'bg-green-400',
    'bg-pink-400',
    'bg-purple-400',
    'bg-orange-400',
];

const API_BASE = '/api/notes';
const PROJECTS_API = '/api/projects';

function getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
    return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };
}

export default function Notes() {
    const [notes, setNotes] = useState<Note[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [editingNote, setEditingNote] = useState<Note | null>(null);
    const [form, setForm] = useState({ title: '', content: '', color: 0, isPinned: false, projectId: '' });

    // Load notes and projects
    useEffect(() => {
        fetchNotes();
        fetchProjects();
    }, []);

    const fetchNotes = async () => {
        try {
            setLoading(true);
            const res = await fetch(API_BASE, { headers: getAuthHeaders() });
            if (!res.ok) throw new Error('Failed to fetch notes');
            const data = await res.json();
            setNotes(data);
        } catch (e: any) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    const fetchProjects = async () => {
        try {
            const res = await fetch(PROJECTS_API, { headers: getAuthHeaders() });
            if (!res.ok) return;
            const data = await res.json();
            setProjects(data);
        } catch {
            // ignore
        }
    };

    const openCreate = () => {
        setEditingNote(null);
        setForm({ title: '', content: '', color: 0, isPinned: false, projectId: '' });
        setShowModal(true);
    };

    const openEdit = (note: Note) => {
        setEditingNote(note);
        setForm({
            title: note.title,
            content: note.content,
            color: note.color,
            isPinned: note.isPinned,
            projectId: note.projectId ? String(note.projectId) : '',
        });
        setShowModal(true);
    };

    const handleSave = async () => {
        if (!form.title.trim()) return;
        const body = {
            title: form.title,
            content: form.content,
            color: form.color,
            isPinned: form.isPinned,
            projectId: form.projectId ? parseInt(form.projectId) : null,
        };

        try {
            if (editingNote) {
                const res = await fetch(`${API_BASE}/${editingNote.id}`, {
                    method: 'PUT',
                    headers: getAuthHeaders(),
                    body: JSON.stringify(body),
                });
                if (!res.ok) throw new Error('Failed to update note');
            } else {
                const res = await fetch(API_BASE, {
                    method: 'POST',
                    headers: getAuthHeaders(),
                    body: JSON.stringify(body),
                });
                if (!res.ok) throw new Error('Failed to create note');
            }
            await fetchNotes();
            setShowModal(false);
        } catch (e: any) {
            setError(e.message);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Delete this note?')) return;
        try {
            const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE', headers: getAuthHeaders() });
            if (!res.ok) throw new Error('Failed to delete note');
            setNotes(prev => prev.filter(n => n.id !== id));
        } catch (e: any) {
            setError(e.message);
        }
    };

    const handleTogglePin = async (id: number) => {
        try {
            const res = await fetch(`${API_BASE}/${id}/pin`, { method: 'PATCH', headers: getAuthHeaders() });
            if (!res.ok) throw new Error('Failed to toggle pin');
            const data = await res.json();
            setNotes(prev => prev.map(n => n.id === id ? { ...n, isPinned: data.isPinned } : n));
        } catch (e: any) {
            setError(e.message);
        }
    };

    const pinned = notes.filter(n => n.isPinned);
    const unpinned = notes.filter(n => !n.isPinned);

    return (
        <div className="p-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Notes</h1>
                    <p className="text-slate-500 text-sm mt-1">Quick thoughts, ideas, and reminders</p>
                </div>
                <button
                    onClick={openCreate}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                    <FiPlus size={16} />
                    New Note
                </button>
            </div>

            {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="text-center text-slate-400 py-20">Loading notes...</div>
            ) : notes.length === 0 ? (
                <div className="text-center py-20">
                    <div className="text-6xl mb-4">📝</div>
                    <h3 className="text-lg font-semibold text-slate-700 mb-2">No notes yet</h3>
                    <p className="text-slate-400 text-sm mb-6">Create your first note to capture ideas and reminders</p>
                    <button
                        onClick={openCreate}
                        className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                        <FiPlus size={16} />
                        Create a Note
                    </button>
                </div>
            ) : (
                <>
                    {pinned.length > 0 && (
                        <div className="mb-8">
                            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <FiMapPin size={12} /> Pinned
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {pinned.map(note => (
                                    <NoteCard key={note.id} note={note} onEdit={openEdit} onDelete={handleDelete} onTogglePin={handleTogglePin} />
                                ))}
                            </div>
                        </div>
                    )}

                    {unpinned.length > 0 && (
                        <div>
                            {pinned.length > 0 && (
                                <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Others</h2>
                            )}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {unpinned.map(note => (
                                    <NoteCard key={note.id} note={note} onEdit={openEdit} onDelete={handleDelete} onTogglePin={handleTogglePin} />
                                ))}
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
                        <div className="flex items-center justify-between p-5 border-b border-slate-100">
                            <h3 className="font-semibold text-slate-800">{editingNote ? 'Edit Note' : 'New Note'}</h3>
                            <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                                <FiX size={20} />
                            </button>
                        </div>
                        <div className="p-5 space-y-4">
                            <input
                                type="text"
                                placeholder="Title"
                                value={form.title}
                                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                            />
                            <textarea
                                placeholder="Write your note here..."
                                value={form.content}
                                onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                                rows={5}
                                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
                            />

                            {/* Color Picker */}
                            <div>
                                <label className="text-xs text-slate-500 font-medium mb-2 block">Color</label>
                                <div className="flex gap-2">
                                    {COLOR_SWATCHES.map((swatch, i) => (
                                        <button
                                            key={i}
                                            title={COLOR_NAMES[i]}
                                            onClick={() => setForm(f => ({ ...f, color: i }))}
                                            className={`w-7 h-7 rounded-full ${swatch} transition-all ${form.color === i ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : 'hover:scale-105'}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Project link */}
                            {projects.length > 0 && (
                                <div>
                                    <label className="text-xs text-slate-500 font-medium mb-1 block">Link to Project (optional)</label>
                                    <select
                                        value={form.projectId}
                                        onChange={e => setForm(f => ({ ...f, projectId: e.target.value }))}
                                        className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
                                    >
                                        <option value="">— No project —</option>
                                        {projects.map(p => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            {/* Pin toggle */}
                            <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-700">
                                <input
                                    type="checkbox"
                                    checked={form.isPinned}
                                    onChange={e => setForm(f => ({ ...f, isPinned: e.target.checked }))}
                                    className="rounded"
                                />
                                Pin this note
                            </label>
                        </div>
                        <div className="flex justify-end gap-3 px-5 pb-5">
                            <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800">
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={!form.title.trim()}
                                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                            >
                                <FiCheck size={14} />
                                {editingNote ? 'Save Changes' : 'Create Note'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

interface NoteCardProps {
    note: Note;
    onEdit: (note: Note) => void;
    onDelete: (id: number) => void;
    onTogglePin: (id: number) => void;
}

function NoteCard({ note, onEdit, onDelete, onTogglePin }: NoteCardProps) {
    const colors = COLOR_CLASSES[note.color] ?? COLOR_CLASSES[0];

    return (
        <div className={`flex flex-col rounded-xl border shadow-sm ${colors.bg} ${colors.border} overflow-hidden hover:shadow-md transition-shadow group`}>
            {/* Card header with actions */}
            <div className={`flex items-center justify-between px-3 py-2 ${colors.header} border-b ${colors.border}`}>
                <span className="text-xs text-slate-500 truncate max-w-[70%]">
                    {note.projectName ? `📁 ${note.projectName}` : 'Personal'}
                </span>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={() => onTogglePin(note.id)}
                        title={note.isPinned ? 'Unpin' : 'Pin'}
                        className={`p-1 rounded transition-colors ${note.isPinned ? 'text-indigo-500' : 'text-slate-400 hover:text-indigo-500'}`}
                    >
                        <FiMapPin size={13} />
                    </button>
                    <button
                        onClick={() => onEdit(note)}
                        className="p-1 rounded text-slate-400 hover:text-slate-700 transition-colors"
                    >
                        <FiEdit3 size={13} />
                    </button>
                    <button
                        onClick={() => onDelete(note.id)}
                        className="p-1 rounded text-slate-400 hover:text-red-500 transition-colors"
                    >
                        <FiTrash2 size={13} />
                    </button>
                </div>
            </div>

            {/* Card body */}
            <div className="p-4 flex-1" onClick={() => onEdit(note)} style={{ cursor: 'pointer' }}>
                <h3 className="font-semibold text-slate-800 text-sm mb-2 leading-snug">{note.title}</h3>
                {note.content && (
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-6 whitespace-pre-wrap">{note.content}</p>
                )}
            </div>

            {/* Card footer */}
            <div className="px-4 pb-3">
                <span className="text-xs text-slate-400">
                    {new Date(note.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
            </div>
        </div>
    );
}
