"use client";
import { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { updateProfile } from 'firebase/auth';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [name, setName] = useState(user?.displayName || '');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const handleSave = async () => {
    if (!user) return;
    
    setSaving(true);
    setMessage('');
    
    try {
      await updateProfile(user, { displayName: name });
      setMessage('Profile updated successfully!');
    } catch (error) {
      setMessage('Failed to update profile');
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  if (!user) {
    return <div className="min-h-screen bg-gradient-to-b from-[#2f2921] to-[#19171b] flex items-center justify-center">
      <div className="text-white">Please sign in to access your profile.</div>
    </div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2f2921] to-[#19171b]">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-3">
            <img src="/logo.png" alt="Copyscale" className="w-8 h-8" />
            <span className="font-cinzel text-2xl tracking-widest text-gold-400">COPYSCALE</span>
          </Link>
          
          <nav className="flex items-center gap-6">
            <Link href="/dashboard" className="text-neutral-300 hover:text-gold-300 text-sm">
              Dashboard
            </Link>
            <Link href="/plans" className="text-neutral-300 hover:text-gold-300 text-sm">
              Plans
            </Link>
            <button onClick={logout} className="text-neutral-300 hover:text-gold-300 text-sm">
              Logout
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="section-title text-3xl text-white mb-8">Profile</h1>
        
        <div className="card p-8 space-y-6">
          <div>
            <label className="block text-neutral-300 text-sm mb-2">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input w-full"
              placeholder="Enter your name"
            />
          </div>
          
          <div>
            <label className="block text-neutral-300 text-sm mb-2">Email</label>
            <input
              type="email"
              value={user.email || ''}
              className="input w-full bg-neutral-800/50"
              disabled
            />
            <p className="text-neutral-500 text-xs mt-1">Email cannot be changed</p>
          </div>

          {message && (
            <p className={`text-sm ${message.includes('success') ? 'text-green-300' : 'text-red-300'}`}>
              {message}
            </p>
          )}
          
          <div className="flex gap-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            
            <Link href="/dashboard" className="btn-ghost">
              Back to Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}