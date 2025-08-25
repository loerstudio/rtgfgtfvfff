"use client";
import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { collection, query, where, orderBy, getDocs, addDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import Link from 'next/link';

interface CopyResult {
  id: string;
  description: string;
  plan: string;
  result: any;
  createdAt: any;
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [copyHistory, setCopyHistory] = useState<CopyResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [description, setDescription] = useState('');
  const [plan, setPlan] = useState<'basic' | 'pro' | 'elite'>('pro');
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (user) {
      loadCopyHistory();
    }
  }, [user]);

  const loadCopyHistory = async () => {
    if (!user) return;
    
    try {
      const q = query(
        collection(db, 'copyResults'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const snapshot = await getDocs(q);
      const results = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as CopyResult[];
      setCopyHistory(results);
    } catch (error) {
      console.error('Error loading copy history:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateCopy = async () => {
    if (!description.trim() || !user) return;
    
    setGenerating(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, plan })
      });
      
      const result = await response.json();
      
      if (response.ok) {
        // Save to Firebase
        await addDoc(collection(db, 'copyResults'), {
          userId: user.uid,
          description,
          plan,
          result,
          createdAt: new Date()
        });
        
        // Refresh history
        loadCopyHistory();
        setDescription('');
      }
    } catch (error) {
      console.error('Error generating copy:', error);
    } finally {
      setGenerating(false);
    }
  };

  if (!user) {
    return <div className="min-h-screen bg-gradient-to-b from-[#2f2921] to-[#19171b] flex items-center justify-center">
      <div className="text-white">Please sign in to access the dashboard.</div>
    </div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2f2921] to-[#19171b]">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Copyscale" className="w-8 h-8" />
            <span className="font-cinzel text-2xl tracking-widest text-gold-400">COPYSCALE</span>
          </div>
          
          <nav className="flex items-center gap-6">
            <Link href="/profile" className="text-neutral-300 hover:text-gold-300 text-sm">
              Profile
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

      <main className="max-w-6xl mx-auto px-6 py-12">
        {/* Create New Copy */}
        <div className="mb-12">
          <h1 className="section-title text-3xl text-white mb-6">Create Copy</h1>
          <div className="card p-6 max-w-4xl">
            <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
              <textarea
                className="textarea min-h-24"
                placeholder="Describe your business..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <div className="flex lg:flex-col gap-3">
                <select 
                  className="select" 
                  value={plan} 
                  onChange={(e) => setPlan(e.target.value as any)}
                >
                  <option value="basic">Starter</option>
                  <option value="pro">Pro</option>
                  <option value="elite">Scale</option>
                </select>
                <button
                  onClick={generateCopy}
                  disabled={generating || !description.trim()}
                  className="btn-primary disabled:opacity-50 whitespace-nowrap"
                >
                  {generating ? 'Creating...' : 'Generate'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Copy History */}
        <div>
          <h2 className="section-title text-2xl text-white mb-6">Your Copy</h2>
          
          {loading ? (
            <div className="text-neutral-400 text-center py-8">Loading...</div>
          ) : copyHistory.length === 0 ? (
            <div className="text-neutral-400 text-center py-8">
              No copy generated yet. Create your first one above!
            </div>
          ) : (
            <div className="grid gap-4">
              {copyHistory.map((item) => (
                <div key={item.id} className="card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-white font-medium mb-1">
                        {item.description.substring(0, 100)}...
                      </h3>
                      <p className="text-neutral-400 text-sm">
                        {item.plan.charAt(0).toUpperCase() + item.plan.slice(1)} plan • {
                          item.createdAt?.toDate?.()?.toLocaleDateString() || 'Recently'
                        }
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid gap-3 max-h-48 overflow-y-auto">
                    {item.result?.brand_slogan && (
                      <div className="bg-black/20 rounded p-3">
                        <p className="text-xs text-gold-300 mb-1">BRAND SLOGAN</p>
                        <p className="text-neutral-200 text-sm">{item.result.brand_slogan}</p>
                      </div>
                    )}
                    {item.result?.instagram_bio && (
                      <div className="bg-black/20 rounded p-3">
                        <p className="text-xs text-gold-300 mb-1">INSTAGRAM BIO</p>
                        <p className="text-neutral-200 text-sm">{item.result.instagram_bio}</p>
                      </div>
                    )}
                    {/* Add more result fields as needed */}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}