import React from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { FiBell, FiCheck, FiTrash2 } from 'react-icons/fi';

export default function Notifications() {
    const { notifications, unreadCount, markRead, markAllRead, clearNotifications } = useApp();

    const TYPE_BADGE: Record<string, any> = { info: 'info', success: 'success', warning: 'warning' };

    return (
        <div className="page">
            <div className="page-header">
                <h1>Notifications {unreadCount > 0 && <span className="header-badge-inline">{unreadCount}</span>}</h1>
                <div className="action-btns">
                    {unreadCount > 0 && <Button variant="secondary" size="sm" onClick={markAllRead}><FiCheck /> Mark all read</Button>}
                    {notifications.length > 0 && <Button variant="danger" size="sm" onClick={clearNotifications}><FiTrash2 /> Clear all</Button>}
                </div>
            </div>

            {notifications.length === 0 ? (
                <Card>
                    <div className="empty-state">
                        <FiBell size={48} className="text-muted" />
                        <p className="text-muted">You're all caught up!</p>
                    </div>
                </Card>
            ) : (
                <div className="notifications-list">
                    {notifications.map((n) => (
                        <div key={n.id} className={`notification-item ${n.isRead ? '' : 'notification-unread'}`} onClick={() => markRead(n.id)}>
                            <div className="notification-content">
                                <Badge variant={TYPE_BADGE[n.type]}>{n.type}</Badge>
                                <p className="notification-msg">{n.message}</p>
                                <p className="text-sm text-muted">{new Date(n.createdAt).toLocaleString()}</p>
                            </div>
                            {!n.isRead && <div className="notification-dot" />}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
