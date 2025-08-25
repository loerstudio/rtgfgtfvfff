"use client";
import { useState } from "react";
import Link from "next/link";
import Tooltip from "./components/Tooltip";

export default function Home() {
  const [description, setDescription] = useState("");
  const [plan, setPlan] = useState<"basic" | "pro" | "elite">("basic");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  async function generate() {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description, plan }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to generate");
      setData(json);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCheckout(planKey: "basic" | "pro" | "elite") {
    setCheckoutError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planKey }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Checkout failed");
      if (json.url) window.location.href = json.url;
    } catch (e: any) {
      setCheckoutError(e.message);
    }
  }

  return (
    <>
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-black/30 border-b border-white/10">
        <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Copyscale" className="w-8 h-8" />
            <div className="flex items-baseline gap-2">
              <span className="font-cinzel text-2xl tracking-widest text-gold-400">COPYSCALE</span>
              <span className="text-sm text-neutral-300/80">AI Copy Suite</span>
            </div>
          </div>
          <ul className="hidden sm:flex items-center gap-8 text-sm text-neutral-200">
            <li><a href="#demo" className="hover:text-gold-300 transition-colors">Demo</a></li>
            <li><a href="#studio" className="hover:text-gold-300 transition-colors">Try It</a></li>
            <li><a href="#pricing" className="hover:text-gold-300 transition-colors">Pricing</a></li>
          </ul>
        </nav>
      </header>
      
      <main className="mx-auto max-w-6xl px-6 pb-24">
      {/* PRIMARY HERO */}
      <section className="pt-32 sm:pt-40 text-center">
        <h1 className="section-title text-6xl sm:text-8xl font-light text-white leading-tight">COPYSCALE</h1>
        <p className="mt-6 text-2xl text-gold-300 tracking-wide">AI Copywriting for Scale</p>
        <p className="mt-4 text-lg text-neutral-300 max-w-2xl mx-auto">1 business description → Complete social media bios, SEO optimization, and ad copy in seconds</p>
        
        {/* CTA BUTTONS */}
        <div className="mt-12 flex flex-col sm:flex-row gap-6 items-center justify-center">
          <button 
            onClick={() => document.getElementById('demo')?.scrollIntoView({behavior: 'smooth'})}
            className="btn-ghost px-8 py-4 text-lg"
          >
            Watch Demo
          </button>
          <Link 
            href="/auth"
            className="btn-primary px-8 py-4 text-lg inline-flex items-center justify-center"
          >
            Start Now
          </Link>
        </div>
        
        {/* SIMPLE STATS */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto">
          <div>
            <p className="text-3xl text-gold-300 font-light">6</p>
            <p className="text-sm text-neutral-400">Platforms</p>
          </div>
          <div>
            <p className="text-3xl text-gold-300 font-light">3s</p>
            <p className="text-sm text-neutral-400">Generation</p>
          </div>
          <div>
            <p className="text-3xl text-gold-300 font-light">∞</p>
            <p className="text-sm text-neutral-400">Refreshes</p>
          </div>
        </div>
      </section>

      {/* DEMO RESULTS */}
      <section id="demo" className="mt-20">
        <div className="text-center mb-12">
          <h2 className="section-title text-3xl text-white">SEE IT WORK</h2>
          <p className="mt-2 text-neutral-400">Real examples from "Luxury fitness coaching for executives"</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input */}
          <div className="card p-6">
            <h3 className="text-gold-300 text-sm tracking-widest mb-4">INPUT</h3>
            <div className="bg-black/30 rounded-lg p-4 border border-white/10">
              <p className="text-neutral-200 text-sm leading-relaxed">
                "I'm a premium fitness coach for busy executives. I help CEOs and entrepreneurs build muscle and lose fat with 3x45min workouts per week. My approach combines science-based training with nutrition coaching. Target audience: C-level executives, 35-55, $200k+ income, time-poor but health-conscious."
              </p>
            </div>
          </div>

          {/* Output */}
          <div className="card p-6">
            <h3 className="text-gold-300 text-sm tracking-widest mb-4">OUTPUT (3 SECONDS)</h3>
            <div className="space-y-3">
              <div className="bg-black/30 rounded-lg p-3 border border-white/10">
                <p className="text-xs text-gold-300 mb-1">INSTAGRAM BIO</p>
                <p className="text-neutral-200 text-sm">Executive Fitness Coach | 3×45min = Elite Physique | Science-Based Training + Nutrition | CEOs Trust Results 💼💪</p>
              </div>
              <div className="bg-black/30 rounded-lg p-3 border border-white/10">
                <p className="text-xs text-gold-300 mb-1">META AD</p>
                <p className="text-neutral-200 text-sm">Stop sacrificing your health for success. C-level executives are building muscle in just 135 minutes per week.</p>
              </div>
              <div className="bg-black/30 rounded-lg p-3 border border-white/10">
                <p className="text-xs text-gold-300 mb-1">SEO TITLE</p>
                <p className="text-neutral-200 text-sm">Executive Fitness Coach | Premium Training for CEOs & Entrepreneurs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROPOSITION */}
      <section className="mt-32">
        <div className="text-center mb-16">
          <h2 className="section-title text-4xl text-white">COMPLETE COPY SUITE</h2>
          <p className="mt-4 text-neutral-400">Everything you need to scale your brand</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-gold-400 to-gold-300 flex items-center justify-center">
              <span className="text-2xl text-black font-bold">6</span>
            </div>
            <h3 className="text-xl text-white mb-2">Social Platforms</h3>
            <p className="text-neutral-400">Instagram, YouTube, TikTok, Facebook, Pinterest, LinkedIn</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-gold-400 to-gold-300 flex items-center justify-center">
              <span className="text-2xl text-black font-bold">∞</span>
            </div>
            <h3 className="text-xl text-white mb-2">SEO & Website</h3>
            <p className="text-neutral-400">Complete optimization for search engines and conversions</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-gold-400 to-gold-300 flex items-center justify-center">
              <span className="text-2xl text-black font-bold">$</span>
            </div>
            <h3 className="text-xl text-white mb-2">Ad Copy</h3>
            <p className="text-neutral-400">High-converting ads for Meta, Google, TikTok, Pinterest</p>
          </div>
        </div>
      </section>

      {/* STUDIO */}
      <section id="studio" className="mt-20">
        <div className="text-center mb-8">
          <h2 className="section-title text-3xl text-white">TRY IT <Tooltip text="Describe your business, target audience, and tone. Our AI will generate professional copy for all selected platforms in seconds." /></h2>
          <p className="mt-2 text-neutral-400">Describe your business → Get instant copy</p>
        </div>
        
        <div className="card p-6 sm:p-8 max-w-4xl mx-auto">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <textarea
                className="textarea min-h-32 text-base"
                placeholder="I'm a luxury fitness coach for busy executives..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <div className="flex lg:flex-col gap-4">
              <select className="select" value={plan} onChange={(e) => setPlan(e.target.value as any)}>
                <option value="basic">Starter</option>
                <option value="pro">Pro</option>
                <option value="elite">Scale</option>
              </select>
              <button disabled={loading || !description} onClick={generate} className="btn-primary disabled:opacity-50 whitespace-nowrap">
                {loading ? "Creating..." : "Generate Copy"}
              </button>
            </div>
          </div>
        </div>

        {error && (
          <p className="mt-4 text-red-300 text-sm">{error}</p>
        )}

        {data && (
          <div className="mt-10 grid gap-6">
            <CopyBlock title="Brand Slogan" text={data.brand_slogan} />
            <CopyBlock title="Instagram Bio" text={data.instagram_bio} />
            <CopyBlock title="YouTube Bio" text={data.youtube_bio} />
            <CopyBlock title="Facebook Bio" text={data.facebook_bio} />
            <CopyBlock title="LinkedIn Headline" text={data.linkedin_headline} />
            <CopyBlock title="LinkedIn About" text={data.linkedin_about} />
            <CopyBlock title="Website SEO" text={formatSEO(data.website_seo)} />
            {data.blog && <CopyBlock title="Blog SEO & Ideas" text={formatBlog(data.blog)} />}
            {data.ads && <CopyBlock title="Ad Copy" text={formatAds(data.ads)} />}
            {data.emails && <CopyBlock title="Emails & DMs" text={formatEmails(data.emails)} />}
          </div>
        )}
      </section>

      {/* PRICING */}
      <section id="pricing" className="mt-20">
        <div className="text-center mb-12">
          <h2 className="section-title text-3xl text-white">PRICING</h2>
          <p className="mt-2 text-neutral-400">Cancel anytime. 7-day guarantee.</p>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-3">
          <PricingCard
            name="Starter"
            price="$70"
            bullet={[
              <>Instagram + YouTube <Tooltip text="Optimized bios with keywords and emojis for maximum engagement" /></>,
              <>LinkedIn headline <Tooltip text="SEO-optimized headline under 220 characters to rank higher" /></>, 
              <>Website SEO basics <Tooltip text="Page titles, meta descriptions, H1 tags, and keyword suggestions" /></>
            ]}
            cta={() => handleCheckout("basic")}
          />
          <PricingCard
            featured
            name="Pro"
            price="$250"
            bullet={[
              <>All 6 social platforms <Tooltip text="Instagram, YouTube, TikTok, Facebook, Pinterest, LinkedIn - complete suite" /></>,
              <>Full website + blog SEO <Tooltip text="Complete SEO strategy including blog post titles, outlines, and optimization" /></>,
              <>TikTok + Pinterest ads <Tooltip text="High-converting ad copy specifically optimized for these platforms" /></>,
              <>Unlimited refreshes <Tooltip text="Generate new copy anytime during your billing month - no limits" /></>
            ]}
            badge="BEST VALUE"
            cta={() => handleCheckout("pro")}
          />
          <PricingCard
            name="Scale"
            price="$500"
            bullet={[
              <>Everything in Pro <Tooltip text="All Pro features plus advanced advertising and strategy" /></>,
              <>Meta + Google ads <Tooltip text="Facebook, Instagram, and Google Ads copy with A/B test variations" /></>, 
              <>Advanced strategies <Tooltip text="Custom keyword research and competitor analysis insights" /></>,
              <>Quarterly reviews <Tooltip text="1-on-1 strategy calls to optimize your copy performance every 3 months" /></>
            ]}
            cta={() => handleCheckout("elite")}
          />
        </div>
        {checkoutError && <p className="text-center mt-6 text-red-300 text-sm">{checkoutError}</p>}
      </section>
    </main>
    
    <footer id="contact" className="border-t border-white/10 mt-20">
      <div className="mx-auto max-w-6xl px-6 py-12 text-sm text-neutral-400 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <p>© {new Date().getFullYear()} Copyscale. All rights reserved.</p>
        <p className="text-neutral-500">Built with love for agencies, businesses & freelancers.</p>
      </div>
    </footer>
    </>
  );
}

function CopyBlock({ title, text }: { title: string; text: string }) {
  return (
    <div className="card p-6 copy-block">
      <div className="flex items-center justify-between">
        <h3 className="text-lg text-white">{title}</h3>
        <button
          className="btn-ghost px-3 py-1 text-xs"
          onClick={() => navigator.clipboard.writeText(text)}
        >
          Copy
        </button>
      </div>
      <pre className="mt-3 text-sm text-neutral-200">{text}</pre>
    </div>
  );
}

function PricingCard({ name, price, bullet, featured, badge, cta }: { name: string; price: string; bullet: (string | React.ReactNode)[]; featured?: boolean; badge?: string; cta: () => void }) {
  return (
    <div className={`relative card p-6 ${featured ? "ring-2 ring-gold-400 scale-[1.02]" : ""}`}>
      {badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-400 text-black text-xs px-3 py-1 rounded-full shadow font-medium">{badge}</span>
      )}
      <div className="text-center">
        <h3 className="text-xl text-white font-medium">{name}</h3>
        <div className="mt-4">
          <span className="text-4xl text-gold-300 font-light">{price}</span>
          <span className="text-neutral-400 text-sm">/mo</span>
        </div>
        
        <ul className="mt-6 space-y-3">
          {bullet.map((b, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-neutral-300">
              <svg className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
              </svg>
              <div className="flex items-center flex-wrap">{b}</div>
            </li>
          ))}
        </ul>
        
        <button onClick={cta} className="btn-primary mt-8 w-full">
          Get Started
        </button>
      </div>
    </div>
  );
}

function formatSEO(seo: any) {
  return `Title: ${seo.title}\nMeta: ${seo.meta_description}\nKeywords: ${seo.keywords?.join(", ")}\nH1: ${seo.h1}\nSections: ${(seo.sections||[]).join(" | ")}`;
}
function formatBlog(blog: any) {
  return `Titles: ${(blog.titles||[]).join(" | ")}\nOutline: ${(blog.outline||[]).join(" > ")}\nSnippet: ${blog.snippet}`;
}
function formatAds(ads: any) {
  const parts: string[] = [];
  if (ads.meta) parts.push(`Meta: ${ads.meta}`);
  if (ads.google) parts.push(`Google: ${ads.google}`);
  if (ads.tiktok) parts.push(`TikTok: ${ads.tiktok}`);
  if (ads.pinterest) parts.push(`Pinterest: ${ads.pinterest}`);
  return parts.join("\n\n");
}
function formatEmails(emails: any) {
  return `Welcome: ${emails.welcome}\n\nCold Email: ${emails.cold_email}\n\nDM: ${emails.cold_dm}`;
}
