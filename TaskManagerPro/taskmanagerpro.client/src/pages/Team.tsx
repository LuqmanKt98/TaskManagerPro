import React, { useEffect, useState } from 'react';
import { usersApi } from '../api';
import type { User } from '../types';
import { UserRole } from '../types';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

export default function Team() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        usersApi.getAll().then(setUsers).catch(console.error).finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

    const admins = users.filter((u) => u.role === UserRole.Admin);
    const members = users.filter((u) => u.role !== UserRole.Admin);

    return (
        <div className="page">
            <div className="page-header">
                <h1>Team</h1>
                <p className="text-muted">{users.length} member{users.length !== 1 ? 's' : ''} total</p>
            </div>

            {admins.length > 0 && (
                <div className="section">
                    <h2 className="section-title">Administrators</h2>
                    <div className="team-grid">
                        {admins.map((u) => <TeamCard key={u.id} user={u} />)}
                    </div>
                </div>
            )}

            <div className="section">
                <h2 className="section-title">Team Members</h2>
                {members.length === 0 ? <p className="text-muted">No members yet.</p> : (
                    <div className="team-grid">{members.map((u) => <TeamCard key={u.id} user={u} />)}</div>
                )}
            </div>
        </div>
    );
}

function TeamCard({ user }: { user: User }) {
    return (
        <Card className="team-card">
            <div className="team-avatar">{user.firstName[0]}{user.lastName[0]}</div>
            <h3 className="team-name">{user.firstName} {user.lastName}</h3>
            <p className="team-email">{user.email}</p>
            <div className="team-badges">
                <Badge variant={user.role === UserRole.Admin ? 'danger' : 'primary'}>
                    {user.role === UserRole.Admin ? 'Admin' : 'User'}
                </Badge>
                <Badge variant={user.isActive ? 'success' : 'default'}>
                    {user.isActive ? 'Active' : 'Inactive'}
                </Badge>
            </div>
            <p className="text-sm text-muted">
                {user.lastLoginAt ? `Last seen ${new Date(user.lastLoginAt).toLocaleDateString()}` : 'Never logged in'}
            </p>
        </Card>
    );
}
