'use client';

import { useState } from 'react';
import { ArrowRight, Play, Sparkles, Scissors, Captions, WandSparkles, Zap, Check, Menu, X, Youtube, Instagram, Video, UploadCloud, ChevronDown } from 'lucide-react';


const features = [
  { icon: Sparkles, title: 'AI finds the moments', text: 'Our AI watches the story, not just the waveform. It finds hooks, insights, punchlines, and moments worth sharing.' },
  { icon: Scissors, title: 'Clips, already cut', text: 'Get a batch of short clips from one long video. No scrubbing through hours of footage.' },
  { icon: Captions, title: 'Captions that pop', text: 'Readable, punchy captions with highlighted keywords—ready for the vertical feed.' },
  { icon: WandSparkles, title: 'Made for every feed', text: 'Reframe to 9:16 and keep the speaker in focus. Export for Shorts, Reels, and TikTok.' },
];
const plans = [
  { name: 'Starter', price: '₹499', detail: 'For creators getting started', credits: '30 clip credits / month', items: ['AI moment detection', 'Auto captions', 'HD exports', '1 brand preset'], featured: false },
  { name: 'Creator', price: '₹999', detail: 'For creators in their flow', credits: '100 clip credits / month', items: ['Everything in Starter', 'Viral moment scoring', 'Caption styles', 'Priority rendering'], featured: true },
  { name: 'Studio', price: '₹2,999', detail: 'For teams & agencies', credits: '400 clip credits / month', items: ['Everything in Creator', 'Client workspaces', 'Brand kits', 'Team seats'], featured: false },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [url, setUrl] = useState('');
  const [demoMessage, setDemoMessage] = useState('');
  function handleDemo() {
    if (!url.trim()) { setDemoMessage('Paste a video link to see how the workflow starts.'); return; }
    setDemoMessage('Demo mode: link captured. Video processing will be connected in the next build.');
  }
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#top"><span className="brand-mark"><Scissors size={18}/></span> clipforge<span className="brand-ai">.ai</span></a>
        <div className="nav-links"><a href="#how">How it works</a><a href="#features">Features</a><a href="#pricing">Pricing</a></div>
        <div className="nav-actions"><a className="login" href="#pricing">Log in</a><a className="btn btn-small btn-light" href="#pricing">Get started <ArrowRight size={15}/></a></div>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
      </nav>
      {mobileOpen && <div className="mobile-menu"><a href="#how" onClick={() => setMobileOpen(false)}>How it works</a><a href="#features" onClick={() => setMobileOpen(false)}>Features</a><a href="#pricing" onClick={() => setMobileOpen(false)}>Pricing</a><a href="#pricing" className="btn btn-light">Get started <ArrowRight size={15}/></a></div>}

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="pill"><span className="pulse-dot"/> YOUR CONTENT. MULTIPLIED. <span className="pill-arrow">↗</span></div>
          <h1>Long videos.<br/><span className="gradient-text">Short-form magic.</span></h1>
          <p className="hero-sub">Turn podcasts, streams, and videos into scroll-stopping clips. Let AI find the moments people want to watch.</p>
          <div className="hero-cta"><a className="btn btn-primary" href="#demo">Start clipping for free <ArrowRight size={17}/></a><a className="watch-link" href="#how"><span className="play-circle"><Play size={13} fill="currentColor"/></span> See how it works</a></div>
          <div className="social-proof"><div className="avatars"><span>J</span><span>M</span><span>A</span><span>K</span></div><div><strong>Built for creators</strong><small>Make more content. Spend less time editing.</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow"/>
          <div className="editor-window">
            <div className="editor-top"><div className="window-dots"><i/><i/><i/></div><span>clipforge studio</span><span className="export-chip">Export <ArrowRight size={12}/></span></div>
            <div className="editor-body">
              <div className="preview-area"><div className="fake-video"><div className="video-light light-a"/><div className="video-light light-b"/><div className="person-silhouette"><div className="head"/><div className="body"/></div><div className="caption-preview">THIS IS YOUR <b>BIG MOMENT.</b></div><span className="video-time">00:32 / 01:14</span></div><div className="preview-label"><span className="vertical-badge">9:16</span><span>AI reframing</span></div></div>
              <div className="timeline"><div className="timeline-label"><span>Timeline</span><span>00:32</span></div><div className="wave"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div><div className="clip-strip"><span>HOOK</span><span>STORY</span><span>PAYOFF</span></div></div>
            </div>
            <div className="floating-score"><div className="score-icon"><Sparkles size={14}/></div><div><strong>Viral score</strong><small>Strong hook detected</small></div><b className="score-num">94</b></div>
            <div className="floating-caption"><span className="caption-mini">Aa</span><div><strong>Captions ready</strong><small>Words synced perfectly</small></div><span className="check-mini"><Check size={13}/></span></div>
          </div>
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
        </div>
      </section>


      <section className="demo-section" id="demo"><div className="wrap demo-wrap"><div className="demo-heading"><div className="eyebrow">YOUR NEXT CLIP STARTS HERE</div><h2>One link. <span className="gradient-text">A whole lot of content.</span></h2><p>Drop in a video and let ClipForge do the heavy lifting.</p></div><div className="demo-input"><div className="url-icon"><Youtube size={20}/></div><input value={url} onChange={e => {setUrl(e.target.value); setDemoMessage('')}} placeholder="Paste a YouTube link or upload a video..."/><button className="btn btn-primary" onClick={handleDemo}>Find my clips <Sparkles size={16}/></button></div><div className="upload-note"><UploadCloud size={14}/> Upload support coming soon <span>•</span> No credit card required</div>{demoMessage && <div className="demo-message">{demoMessage}</div>}</div></section>

      <section className="stats wrap"><div><strong>1 video</strong><span>is all it takes</span></div><div><strong>10+ clips</strong><span>potential moments</span></div><div><strong>Minutes, not hours</strong><span>editing time saved</span></div><div className="stat-last"><strong>Made for vertical</strong><span>Shorts · Reels · TikTok</span></div></section>

      <section className="features-section wrap" id="features"><div className="section-head"><div className="eyebrow">YOUR AI EDITING SIDEKICK</div><h2>Less editing. <span className="gradient-text">More creating.</span></h2><p>Everything you need to turn one upload into a content pipeline.</p></div><div className="feature-grid">{features.map(({icon: Icon,title,text},i)=><article className="feature-card" key={title}><div className={`feature-icon feature-${i}`}><Icon size={21}/></div><h3>{title}</h3><p>{text}</p><span className="feature-number">0{i+1}</span></article>)}</div></section>
      <section className="how-section" id="how"><div className="wrap"><div className="section-head"><div className="eyebrow">THREE STEPS. THAT'S IT.</div><h2>From full-length to <span className="gradient-text">feed-ready.</span></h2></div><div className="steps"><div className="step"><div className="step-number">01</div><div className="step-icon"><Video size={24}/></div><h3>Bring your video</h3><p>Upload a podcast, interview, webinar, or paste a video link.</p></div><div className="step-connector">····················· <ArrowRight size={17}/></div><div className="step"><div className="step-number">02</div><div className="step-icon"><Sparkles size={24}/></div><h3>AI finds the gold</h3><p>We spot standout moments and turn them into short clips with context.</p></div><div className="step-connector">····················· <ArrowRight size={17}/></div><div className="step"><div className="step-number">03</div><div className="step-icon"><Zap size={24}/></div><h3>Polish & publish</h3><p>Review, caption, export, and post your clips wherever your audience is.</p></div></div></div></section>
      <section className="pricing-section wrap" id="pricing"><div className="section-head"><div className="eyebrow">STRAIGHTFORWARD PRICING</div><h2>Start free. <span className="gradient-text">Scale when you grow.</span></h2><p>Pick the plan that fits your content rhythm.</p></div><div className="pricing-grid">{plans.map(plan=><article className={`pricing-card ${plan.featured?'pricing-featured':''}`} key={plan.name}>{plan.featured&&<div className="popular">MOST POPULAR</div>}<h3>{plan.name}</h3><p className="plan-detail">{plan.detail}</p><div className="price">{plan.price}<span>/ month</span></div><div className="credits">{plan.credits}</div><a href="#demo" className={`btn ${plan.featured?'btn-primary':'btn-outline'}`}>Choose {plan.name} <ArrowRight size={15}/></a><div className="plan-divider"/><ul>{plan.items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul></article>)}</div></section>
      <section className="closing wrap"><div className="closing-inner"><div className="closing-glow"/><div className="eyebrow">YOUR CONTENT HAS MORE TO SAY</div><h2>Ready to make your<br/><span className="gradient-text">next 10 clips?</span></h2><p>Less time on timelines. More time being a creator.</p><a href="#demo" className="btn btn-primary">Try ClipForge free <ArrowRight size={17}/></a></div></section>
      <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark"><Scissors size={18}/></span> clipforge<span className="brand-ai">.ai</span></a><span>© 2026 ClipForge AI. Made for creators.</span><div className="footer-social"><a href="#top" aria-label="Instagram"><Instagram size={17}/></a><a href="#top" aria-label="YouTube"><Youtube size={17}/></a></div></footer>
    </main>
  );
}
