import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { authApi } from '../api';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { toast } from 'react-toastify';

export default function Settings() {
  const { user, updateUser } = useAuth();
  const { darkMode, toggleDarkMode } = useApp();

  // Profile form
  const [profile, setProfile] = useState({ firstName: user?.firstName || '', lastName: user?.lastName || '', email: user?.email || '' });
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
  const [savingProfile, setSavingProfile] = useState(false);

  // Password form
  const [pwd, setPwd] = useState({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
  const [pwdErrors, setPwdErrors] = useState<Record<string, string>>({});
  const [savingPwd, setSavingPwd] = useState(false);

  const setP = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setProfile((prev) => ({ ...prev, [key]: e.target.value }));

  const setPw = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setPwd((prev) => ({ ...prev, [key]: e.target.value }));

  const validateProfile = () => {
    const e: Record<string, string> = {};
    if (!profile.firstName) e.firstName = 'Required';
    if (!profile.lastName) e.lastName = 'Required';
    if (!profile.email || !/\S+@\S+\.\S+/.test(profile.email)) e.email = 'Valid email required';
    return e;
  };

  const validatePwd = () => {
    const e: Record<string, string> = {};
    if (!pwd.currentPassword) e.currentPassword = 'Required';
    if (!pwd.newPassword || pwd.newPassword.length < 8) e.newPassword = 'Minimum 8 characters';
    if (pwd.newPassword !== pwd.confirmNewPassword) e.confirmNewPassword = 'Passwords do not match';
    return e;
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateProfile();
    if (Object.keys(errs).length > 0) { setProfileErrors(errs); return; }
    setSavingProfile(true);
    try {
      const updated = await authApi.updateProfile(profile);
      updateUser(updated);
      toast.success('Profile updated');
    } catch { toast.error('Failed to update profile'); }
    finally { setSavingProfile(false); }
  };

  const handlePwdSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validatePwd();
    if (Object.keys(errs).length > 0) { setPwdErrors(errs); return; }
    setSavingPwd(true);
    try {
      await authApi.changePassword(pwd);
      toast.success('Password changed');
      setPwd({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    } catch { toast.error('Failed to change password'); }
    finally { setSavingPwd(false); }
  };

  return (
    <div className="page">
      <div className="page-header"><h1>Settings</h1></div>

      <div className="settings-grid">
        {/* Profile */}
        <Card>
          <h2 className="card-title">Profile</h2>
          <form onSubmit={handleProfileSave} className="form-stack" noValidate>
            <div className="form-row">
              <Input label="First Name" value={profile.firstName} onChange={setP('firstName')} error={profileErrors.firstName} />
              <Input label="Last Name" value={profile.lastName} onChange={setP('lastName')} error={profileErrors.lastName} />
            </div>
            <Input label="Email" type="email" value={profile.email} onChange={setP('email')} error={profileErrors.email} />
            <Button type="submit" isLoading={savingProfile}>Save Profile</Button>
          </form>
        </Card>

        {/* Password */}
        <Card>
          <h2 className="card-title">Change Password</h2>
          <form onSubmit={handlePwdSave} className="form-stack" noValidate>
            <Input label="Current Password" type="password" value={pwd.currentPassword} onChange={setPw('currentPassword')} error={pwdErrors.currentPassword} />
            <Input label="New Password" type="password" value={pwd.newPassword} onChange={setPw('newPassword')} error={pwdErrors.newPassword} />
            <Input label="Confirm New Password" type="password" value={pwd.confirmNewPassword} onChange={setPw('confirmNewPassword')} error={pwdErrors.confirmNewPassword} />
            <Button type="submit" isLoading={savingPwd}>Change Password</Button>
          </form>
        </Card>

        {/* Appearance */}
        <Card>
          <h2 className="card-title">Appearance</h2>
          <div className="settings-row">
            <div>
              <p className="settings-label">Dark Mode</p>
              <p className="text-muted text-sm">Toggle between light and dark theme</p>
            </div>
            <button
              className={`toggle-switch ${darkMode ? 'toggle-on' : ''}`}
              onClick={toggleDarkMode}
              type="button"
              aria-label="Toggle dark mode"
            >
              <span className="toggle-thumb" />
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
