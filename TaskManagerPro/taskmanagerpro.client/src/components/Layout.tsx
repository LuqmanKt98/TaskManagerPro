import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
    FiHome, FiFolderPlus, FiCheckSquare, FiUsers, FiSettings,
    FiLogOut, FiBarChart2, FiCalendar, FiFileText, FiBell, FiMenu, FiX, FiSun, FiMoon, FiBookOpen,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { toast } from 'react-toastify';

// ─── Nav items ────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
    { label: 'Dashboard', path: '/dashboard', icon: FiHome, end: true },
    { label: 'Projects', path: '/projects', icon: FiFolderPlus },
    { label: 'Tasks', path: '/tasks', icon: FiCheckSquare },
    // { label: 'Analytics', path: '/analytics', icon: FiBarChart2 },
    { label: 'Calendar', path: '/calendar', icon: FiCalendar },
    { label: 'Notes', path: '/notes', icon: FiBookOpen },
    // { label: 'Reports', path: '/reports', icon: FiFileText },
    // { label: 'Team', path: '/team', icon: FiUsers },
    // { label: 'Notifications', path: '/notifications', icon: FiBell },
    { label: 'Settings', path: '/settings', icon: FiSettings },
    { label: 'Users', path: '/users', icon: FiUsers, adminOnly: true },
];

// ─── Layout ───────────────────────────────────────────────────────────────────

export default function Layout() {
    const { user, logout } = useAuth();
    const { sidebarOpen, toggleSidebar, closeSidebar, unreadCount, darkMode, toggleDarkMode } = useApp();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const visibleNav = NAV_ITEMS.filter((item) => {
        if (item.adminOnly) return user?.role === UserRole.Admin;
        return true;
    });

    return (
        <div className="app-layout">
            {/* Mobile overlay */}
            {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar} />}

            {/* ── Sidebar ── */}
            <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
                {/* Logo */}
                <div className="sidebar-logo">
                    <span className="logo-icon">✓</span>
                    <span className="logo-text">TaskPro</span>
                </div>

                {/* Navigation */}
                <nav className="sidebar-nav">
                    {visibleNav.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                            onClick={closeSidebar}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
                        >
                            <item.icon />
                            <span>{item.label}</span>
                            {item.label === 'Notifications' && unreadCount > 0 && (
                                <span className="nav-badge">{unreadCount}</span>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Footer: user info + logout */}
                <div className="sidebar-footer">
                    {user && (
                        <div className="sidebar-user">
                            <div className="user-avatar">{user.firstName[0]}{user.lastName[0]}</div>
                            <div className="user-info">
                                <p className="user-name">{user.firstName} {user.lastName}</p>
                                <p className="user-role">{user.role === UserRole.Admin ? 'Admin' : 'User'}</p>
                            </div>
                        </div>
                    )}
                    <button className="sidebar-logout" onClick={handleLogout}>
                        <FiLogOut />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* ── Main content ── */}
            <div className="main-content">
                {/* Header */}
                <header className="header">
                    <button className="menu-btn" onClick={toggleSidebar} aria-label="Toggle menu">
                        {sidebarOpen ? <FiX /> : <FiMenu />}
                    </button>

                    <div className="header-right">
                        <button className="icon-btn" onClick={toggleDarkMode} aria-label="Toggle dark mode">
                            {darkMode ? <FiSun /> : <FiMoon />}
                        </button>
                        {/* <NavLink to="/notifications" className="icon-btn notification-btn">
                            <FiBell />
                            {unreadCount > 0 && <span className="header-badge">{unreadCount}</span>}
                        </NavLink> */}
                    </div>
                </header>

                {/* Page content */}
                <main className="page-content">
                    <div className="page-container">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
