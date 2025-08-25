"use client";
import { useAuth } from '@/lib/auth-context';
import Link from 'next/link';

export default function PlansPage() {
  const { user, logout } = useAuth();

  const handleBillingPortal = async () => {
    try {
      const response = await fetch('/api/billing-portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerId: user?.uid })
      });
      
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Error opening billing portal:', error);
    }
  };

  const handleCheckout = async (plan: string) => {
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, userId: user?.uid })
      });
      
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
    }
  };

  if (!user) {
    return <div className="min-h-screen bg-gradient-to-b from-[#2f2921] to-[#19171b] flex items-center justify-center">
      <div className="text-white">Please sign in to manage your plan.</div>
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
            <Link href="/profile" className="text-neutral-300 hover:text-gold-300 text-sm">
              Profile
            </Link>
            <button onClick={logout} className="text-neutral-300 hover:text-gold-300 text-sm">
              Logout
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="section-title text-3xl text-white text-center mb-8">Manage Your Plan</h1>
        
        {/* Current Plan Card */}
        <div className="card p-6 mb-8 text-center">
          <h2 className="text-xl text-white mb-2">Current Plan</h2>
          <p className="text-neutral-300 mb-4">You're on the <strong>Free</strong> plan</p>
          <button 
            onClick={handleBillingPortal}
            className="btn-ghost"
          >
            Manage Billing
          </button>
        </div>

        {/* Pricing Plans */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card p-6 text-center">
            <h3 className="text-xl text-white font-medium">Starter</h3>
            <div className="mt-4">
              <span className="text-4xl text-gold-300 font-light">$70</span>
              <span className="text-neutral-400 text-sm">/mo</span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-neutral-300">
              <li>Instagram + YouTube</li>
              <li>LinkedIn headline</li>
              <li>Website SEO basics</li>
            </ul>
            <button 
              onClick={() => handleCheckout('basic')}
              className="btn-primary mt-8 w-full"
            >
              Upgrade to Starter
            </button>
          </div>

          <div className="card p-6 text-center ring-2 ring-gold-400 scale-[1.02]">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-400 text-black text-xs px-3 py-1 rounded-full shadow font-medium">
              BEST VALUE
            </span>
            <h3 className="text-xl text-white font-medium">Pro</h3>
            <div className="mt-4">
              <span className="text-4xl text-gold-300 font-light">$250</span>
              <span className="text-neutral-400 text-sm">/mo</span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-neutral-300">
              <li>All 6 social platforms</li>
              <li>Full website + blog SEO</li>
              <li>TikTok + Pinterest ads</li>
              <li>Unlimited refreshes</li>
            </ul>
            <button 
              onClick={() => handleCheckout('pro')}
              className="btn-primary mt-8 w-full"
            >
              Upgrade to Pro
            </button>
          </div>

          <div className="card p-6 text-center">
            <h3 className="text-xl text-white font-medium">Scale</h3>
            <div className="mt-4">
              <span className="text-4xl text-gold-300 font-light">$500</span>
              <span className="text-neutral-400 text-sm">/mo</span>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-neutral-300">
              <li>Everything in Pro</li>
              <li>Meta + Google ads</li>
              <li>Advanced strategies</li>
              <li>Quarterly reviews</li>
            </ul>
            <button 
              onClick={() => handleCheckout('elite')}
              className="btn-primary mt-8 w-full"
            >
              Upgrade to Scale
            </button>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link href="/dashboard" className="text-gold-300 hover:text-gold-400 text-sm">
            ← Back to Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}