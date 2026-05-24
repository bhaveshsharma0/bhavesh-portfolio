import React, { useState } from 'react';
import { 
  Menu, X, ExternalLink, Calendar, Download, CheckCircle, 
  Briefcase, Star, Tool, Code, Shield, Brain, ChevronRight, 
  ArrowRight, Mail, DollarSign, Award, Clock, BookOpen, Layers
} from 'lucide-react';

export default function App() {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Modal States
  const [selectedRoadmap, setSelectedRoadmap] = useState(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  // Form Submission States
  const [roadmapEmail, setRoadmapEmail] = useState('');
  const [roadmapSubmitted, setRoadmapSubmitted] = useState(false);
  
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', linkedin: '', goals: '' });
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const [paymentEmail, setPaymentEmail] = useState('');
  const [paymentSubmitted, setPaymentSubmitted] = useState(false);

  // Core Data Structure for AI/ML Certifications
  const certifications = [
    {
      id: 'foundation',
      badge: 'BEGINNER FRIENDLY',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      title: 'Google AI Professional Certificate',
      role: 'AI Consultant / Entry-Level ML Engineer',
      features: ['Vibe Coding Fundamentals', 'Prompt Engineering Mastery', 'Agent Orchestration Basics', 'Industry-Recognized Credential'],
      hours: { intro: 20, prompt: 15, agents: 25, capstone: 10 },
      pricing: [
        { label: 'Free (Audit Mode)', desc: 'Full video access, no certificate' },
        { label: '$49/month', desc: 'Coursera Plus with graded assignments' },
        { label: 'Financial Aid', desc: 'Available for qualifying applicants' }
      ],
      color: 'from-emerald-400 to-cyan-400',
      btnGlow: 'shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]'
    },
    {
      id: 'professional',
      badge: 'MOST POPULAR',
      badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
      title: 'ML Engineering Lifecycle (Vertex AI)',
      role: 'Mid-Level AI Architect / MLOps Engineer',
      features: ['LLM Fine-Tuning Techniques', 'End-to-End MLOps Pipelines', 'Production Cloud Deployment (GCP)', 'Real-World Industry Projects'],
      hours: { intro: 30, prompt: 40, agents: 35, capstone: 25 },
      pricing: [
        { label: 'Coursera Plus', desc: '$399/year (includes ALL courses)' },
        { label: 'Certification Exam', desc: '$299 (Google Cloud Professional)' },
        { label: 'Bundle Discount', desc: '$599 total (save $99)' }
      ],
      color: 'from-purple-400 to-pink-400',
      btnGlow: 'shadow-[0_0_15px_rgba(124,58,237,0.3)] hover:shadow-[0_0_25px_rgba(124,58,237,0.5)]'
    },
    {
      id: 'expert',
      badge: 'ADVANCED',
      badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      title: 'Deep Learning & Generative AI Systems',
      role: 'Senior AI Research Engineer / AI Architect',
      features: ['Custom Neural Network Architectures', 'JAX & PyTorch Deep Dive', 'Transformer Models from Scratch', 'Research Paper Implementation'],
      hours: { intro: 45, prompt: 50, agents: 40, capstone: 35 },
      pricing: [
        { label: 'Executive Program', desc: '$499 (one-time payment)' },
        { label: 'University Partnership', desc: '$799 (official credit included)' },
        { label: 'Corporate Cohort', desc: 'Custom tailored team pricing' }
      ],
      color: 'from-amber-400 to-orange-500',
      btnGlow: 'shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)]'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0e27] text-[#e2e8f0] font-sans antialiased selection:bg-[#00d9ff]/30 selection:text-white overflow-x-hidden">
      
      {/* GLOBAL BACKGROUND ORBS */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00d9ff]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#7c3aed]/10 rounded-full blur-[150px] pointer-events-none" />

      {/* FIXED HEADER NAVIGATION */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0e27]/80 backdrop-blur-md border-b border-[#00d9ff]/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo / Identity */}
          <div className="flex flex-col">
            <span className="text-xl font-black bg-gradient-to-r from-[#00d9ff] to-[#7c3aed] bg-clip-text text-transparent tracking-tight">
              Bhavesh Sharma (Prince)
            </span>
            <span className="hidden sm:inline text-xs font-semibold text-[#94a3b8] tracking-wider uppercase mt-0.5">
              Law Student • Engineer • Tech Innovator
            </span>
          </div>

          {/* Desktop Tab System */}
          <div className="hidden lg:flex space-x-2 bg-[#151b3b] p-1.5 rounded-xl border border-white/5">
            {[
              { id: 'home', label: 'Home & Portfolio' },
              { id: 'hub', label: 'AI/ML Career Hub' },
              { id: 'services', label: 'Monetized Services' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-lg text-sm font-bold tracking-wide transition-all duration-300 ${
                  activeTab === tab.id 
                    ? 'bg-gradient-to-r from-[#00d9ff]/20 to-[#7c3aed]/20 text-white border border-[#00d9ff]/30 shadow-[0_0_15px_rgba(0,217,255,0.15)]' 
                    : 'text-[#94a3b8] hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Hamburger Mobile Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden p-2 text-[#94a3b8] hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Slider */}
        {mobileMenuOpen && (
          <div className="lg:hidden w-full bg-[#151b3b] border-t border-[#00d9ff]/20 p-4 space-y-2 absolute top-20 left-0 shadow-xl transition-all">
            {[
              { id: 'home', label: 'Home & Portfolio' },
              { id: 'hub', label: 'AI/ML Career Hub' },
              { id: 'services', label: 'Monetized Services' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setMobileMenuOpen(false); }}
                className={`w-full text-left px-4 py-3 rounded-lg font-bold text-sm transition-all ${
                  activeTab === tab.id ? 'bg-[#00d9ff]/20 text-white border-l-4 border-[#00d9ff]' : 'text-[#94a3b8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* MAIN VIEW CONTROLLER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        
        {/* ================= TAB 1: HOME & PORTFOLIO ================= */}
        {activeTab === 'home' && (
          <div className="space-y-24 animate-fadeIn">
            
            {/* HERO SECTION */}
            <section className="relative rounded-3xl p-8 md:p-16 text-center bg-gradient-to-br from-[#151b3b] via-[#1a1f3a] to-[#0a0e27] border border-[#00d9ff]/10 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,217,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,217,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
              <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                <span className="px-4 py-1.5 text-xs font-black tracking-widest text-[#00d9ff] bg-[#00d9ff]/10 rounded-full border border-[#00d9ff]/20 uppercase">
                  Welcome to my Sandbox
                </span>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
                  Building the Future at the Intersection of{' '}
                  <span className="bg-gradient-to-r from-[#00d9ff] to-[#7c3aed] bg-clip-text text-transparent">
                    Law, Code & AI
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-[#94a3b8] max-w-2xl mx-auto font-medium leading-relaxed">
                  Navigating multidisciplinary frontiers to build secure automation tools, dynamic career roadmaps, and robust compliance systems.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
                  <button 
                    onClick={() => setActiveTab('hub')}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#00d9ff] to-[#7c3aed] text-white font-bold transition-all duration-300 hover:scale-[1.03] shadow-[0_4px_20px_rgba(0,217,255,0.3)] flex items-center justify-center gap-2"
                  >
                    Explore Career Hub <ArrowRight size={18} />
                  </button>
                  <button 
                    onClick={() => setActiveTab('services')}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#151b3b] text-white font-bold transition-all border border-[#00d9ff]/30 hover:bg-[#00d9ff]/10 flex items-center justify-center gap-2"
                  >
                    View Services
                  </button>
                </div>
              </div>
            </section>

            {/* ABOUT ME GRID */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <h2 className="text-3xl font-extrabold tracking-tight text-white">About My Journey</h2>
                <p className="text-base md:text-lg text-[#94a3b8] leading-relaxed">
                  I'm Bhavesh Sharma, navigating a unique path that bridges engineering precision, legal frameworks, and cutting-edge AI innovation. From building automation systems to exploring regulatory technology, my journey is defined by curiosity and impact.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'Software Dev & Architecture',
                    'AI/ML Prototyping',
                    'Legal Technology Systems',
                    'Career Pivots & Mentorship'
                  ].map((skill, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-[#151b3b] rounded-xl border border-white/5">
                      <span className="w-2 h-2 rounded-full bg-[#00d9ff] shadow-[0_0_8px_#00d9ff]" />
                      <span className="text-sm font-semibold text-white">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-5 p-8 rounded-3xl bg-gradient-to-br from-[#1a1f3a] to-[#151b3b] border border-[#00d9ff]/20 shadow-xl relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00d9ff]/10 to-[#7c3aed]/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#00d9ff]/10 flex items-center justify-center border border-[#00d9ff]/30">
                    <Brain className="text-[#00d9ff]" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">The Multidisciplinary Thesis</h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed">
                    "I believe the future belongs to multidisciplinary innovators who can translate complex technology architectures into real-world compliant solutions."
                  </p>
                </div>
              </div>
            </section>

            {/* PORTFOLIO GRID */}
            <section className="space-y-8">
              <div className="text-center md:text-left">
                <h2 className="text-3xl font-extrabold tracking-tight text-white">Featured Project Portfolios</h2>
                <p className="text-[#94a3b8] mt-2 font-medium">Production and beta systems architecture deployment logs.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    title: 'LegalTech Automation Platform',
                    desc: 'AI-powered document analysis system reducing legal review time requirements by 60%.',
                    tech: ['Python', 'NLP', 'React', 'PostgreSQL'],
                    status: 'Production',
                    statusColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  },
                  {
                    title: 'Smart Contract Auditing Tool',
                    desc: 'Automated semantic vulnerability detection matrix engines tailored for layer-1 smart contracts.',
                    tech: ['Solidity', 'Node.js', 'Machine Learning'],
                    status: 'Beta',
                    statusColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20'
                  },
                  {
                    title: 'AI Career Transition Assistant',
                    desc: 'Intelligent roadmap generation systems specializing in mid-level tech career pivoting pipelines.',
                    tech: ['OpenAI API', 'Next.js', 'TailwindCSS'],
                    status: 'Live',
                    statusColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                  }
                ].map((project, i) => (
                  <div key={i} className="group p-6 rounded-2xl bg-[#1a1f3a] border border-[#00d9ff]/10 hover:border-[#00d9ff]/40 transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between shadow-lg">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${project.statusColor}`}>
                          {project.status}
                        </span>
                        <Code size={16} className="text-[#94a3b8]" />
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#00d9ff] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#94a3b8] leading-relaxed">{project.desc}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap gap-2">
                      {project.tech.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-[#151b3b] text-white text-xs font-medium rounded-md border border-white/5">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ================= TAB 2: AI/ML CAREER HUB ================= */}
        {activeTab === 'hub' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                AI/ML Career Transition & Certification Roadmap
              </h2>
              <p className="text-lg text-[#94a3b8] font-medium">
                Curated architectural development paths from technical foundation to global enterprise engineering—with clean, transparent metrics.
              </p>
            </div>

            {/* CERTIFICATION GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {certifications.map((cert) => (
                <div key={cert.id} className="p-6 rounded-2xl bg-[#1a1f3a] border border-white/5 flex flex-col justify-between shadow-xl relative overflow-hidden group">
                  <div className="space-y-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-black tracking-wider border ${cert.badgeColor}`}>
                      {cert.badge}
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-[#00d9ff] transition-colors">{cert.title}</h3>
                      <p className="text-sm font-semibold text-[#94a3b8] mt-1 flex items-center gap-1.5">
                        <Briefcase size={14} /> Target: {cert.role}
                      </p>
                    </div>

                    {/* Features checklist */}
                    <ul className="space-y-2.5 pt-2">
                      {cert.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-[#e2e8f0]">
                          <CheckCircle size={16} className="text-[#00d9ff] mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Simple Pricing Info */}
                    <div className="p-4 bg-[#151b3b] rounded-xl border border-white/5 space-y-2">
                      <span className="text-xs font-black tracking-widest text-[#94a3b8] uppercase">Cost Blueprint</span>
                      <div className="space-y-1">
                        {cert.pricing.map((p, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs">
                            <span className="font-bold text-white">{p.label}</span>
                            <span className="text-[#94a3b8]">{p.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedRoadmap(cert)}
                    className={`mt-6 w-full py-3.5 rounded-xl bg-gradient-to-r ${cert.color} text-[#0a0e27] font-black tracking-wide text-sm transition-all duration-300 hover:scale-[1.02] ${cert.btnGlow}`}
                  >
                    Get Guided Roadmap
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: MONETIZED SERVICES ================= */}
        {activeTab === 'services' && (
          <div className="space-y-12 animate-fadeIn">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                Premium Services & Knowledge Architectures
              </h2>
              <p className="text-lg text-[#94a3b8] font-medium">
                Accelerate your technical cross-training with production-grade direct consultation blueprints.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* SERVICE CARD 1 */}
              <div className="p-6 rounded-2xl bg-[#1a1f3a] border border-[#00d9ff]/20 flex flex-col justify-between shadow-xl relative">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#00d9ff]/10 border border-[#00d9ff]/20 flex items-center justify-center">
                    <Briefcase className="text-[#00d9ff]" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Legal-Tech & AI Career Strategy</h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed">
                    Private 60-minute optimization architecture call covering cross-disciplinary targeting frameworks and portfolio reviews.
                  </p>
                  <div className="flex items-center gap-1 text-amber-400 font-bold text-sm">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <span className="text-white ml-1">4.9/5 (28 clients)</span>
                  </div>
                  <div className="text-2xl font-extrabold text-white pt-2">
                    $75 <span className="text-xs text-[#94a3b8] font-normal">/ Session</span>
                  </div>
                </div>
                <button 
                  onClick={() => setBookingModalOpen(true)}
                  className="mt-6 w-full py-3.5 bg-gradient-to-r from-[#00d9ff] to-[#7c3aed] text-white font-bold rounded-xl shadow-[0_0_15px_rgba(0,217,255,0.2)] hover:scale-[1.02] transition-all"
                >
                  Book Premium Session
                </button>
              </div>

              {/* SERVICE CARD 2 */}
              <div className="p-6 rounded-2xl bg-[#1a1f3a] border border-white/5 flex flex-col justify-between shadow-xl">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#7c3aed]/10 border border-[#7c3aed]/20 flex items-center justify-center">
                    <Download className="text-[#7c3aed]" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">AI/ML Career Transition Checklist</h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed">
                    Comprehensive, interactive asset matrix outlining exact target objectives, assessment links, and resource indexing.
                  </p>
                  <div className="text-xs font-bold bg-white/5 px-2.5 py-1 rounded text-white inline-block">
                    Interactive Notion + PDF Pipeline
                  </div>
                  <div className="text-2xl font-extrabold text-white pt-2">
                    $19 <span className="text-xs text-[#94a3b8] font-normal">one-time</span>
                  </div>
                </div>
                <button 
                  onClick={() => setPaymentModalOpen(true)}
                  className="mt-6 w-full py-3.5 bg-[#151b3b] border border-[#7c3aed]/50 hover:bg-[#7c3aed]/10 text-white font-bold rounded-xl transition-all hover:scale-[1.02]"
                >
                  Download Asset Guide
                </button>
              </div>

              {/* SERVICE CARD 3 */}
              <div className="p-6 rounded-2xl bg-[#1a1f3a] border border-white/5 flex flex-col justify-between shadow-xl">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                    <Layers className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Productivity & Learning Toolkit</h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed">
                    Hand-selected environment tools, models, and books critical for modern automated workflow setups.
                  </p>
                  <div className="space-y-1.5 pt-2">
                    {['Cursor AI Pro IDE', 'GCP Free Tier Engine Sandbox', 'Designing Data-Intensive Systems'].map((tool, idx) => (
                      <div key={idx} className="text-xs text-[#e2e8f0] flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#00d9ff]" /> {tool}
                      </div>
                    ))}
                  </div>
                </div>
                <a 
                  href="https://cursor.sh" 
                  target="_blank" 
                  rel="noreferrer"
                  className="mt-6 w-full py-3.5 bg-white/5 hover:bg-white/10 text-center text-white font-bold text-sm rounded-xl border border-white/10 transition-all flex items-center justify-center gap-2"
                >
                  Browse Setup Utilities <ExternalLink size={14} />
                </a>
              </div>

            </div>
          </div>
        )}
      </main>

      {/* ================= MODAL DEPLOYMENT INTERFACES ================= */}

      {/* RIGHT SIDEBAR SLIDE-OUT: GUIDED ROADMAPS */}
      {selectedRoadmap && (
        <div className="fixed inset-0 z-50 bg-[#0a0e27]/80 backdrop-blur-sm flex justify-end animate-fadeIn">
          <div className="absolute inset-0" onClick={() => { setSelectedRoadmap(null); setRoadmapSubmitted(false); }} />
          <div className="relative w-full max-w-lg bg-[#151b3b] border-l border-[#00d9ff]/20 p-6 md:p-8 overflow-y-auto h-full flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <span className="text-xs font-black tracking-wider text-[#00d9ff] uppercase bg-[#00d9ff]/10 px-3 py-1 rounded-md border border-[#00d9ff]/20">
                  {selectedRoadmap.badge}
                </span>
                <button onClick={() => { setSelectedRoadmap(null); setRoadmapSubmitted(false); }} className="text-[#94a3b8] hover:text-white p-1">
                  <X size={24} />
                </button>
              </div>

              <div>
                <h3 className="text-2xl font-black text-white">{selectedRoadmap.title}</h3>
                <p className="text-sm font-semibold text-[#94a3b8] mt-1">90-Day Structural Acceleration Engine</p>
              </div>

              {/* Weekly Chronological Path Timeline */}
              <div className="space-y-4 border-l border-white/10 pl-4 py-2">
                <div className="relative">
                  <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#00d9ff]" />
                  <h4 className="text-sm font-bold text-white">Weeks 1-3: Architecture Foundation</h4>
                  <p className="text-xs text-[#94a3b8] mt-0.5">Core logic processing modules ({selectedRoadmap.hours.intro} hrs structured training).</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#7c3aed]" />
                  <h4 className="text-sm font-bold text-white">Weeks 4-7: Algorithmic Specialization</h4>
                  <p className="text-xs text-[#94a3b8] mt-0.5">Prompt design matrix engineering & tuning workflows ({selectedRoadmap.hours.prompt} hrs).</p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <h4 className="text-sm font-bold text-white">Weeks 8-12: System Integration</h4>
                  <p className="text-xs text-[#94a3b8] mt-0.5">Agent deployment framework operations ({selectedRoadmap.hours.agents + selectedRoadmap.hours.capstone} hrs).</p>
                </div>
              </div>
            </div>

            {/* Email Lead Gen Capture Wrapper */}
            <div className="pt-6 border-t border-white/5 mt-8">
              {!roadmapSubmitted ? (
                <form onSubmit={(e) => { e.preventDefault(); setRoadmapSubmitted(true); }} className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-wider text-white">Unlock Full Technical Syllabus</label>
                  <div className="flex gap-2">
                    <input 
                      type="email" 
                      required 
                      value={roadmapEmail}
                      onChange={(e) => setRoadmapEmail(e.target.value)}
                      placeholder="Enter active delivery email" 
                      className="w-full bg-[#0a0e27] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00d9ff] transition-colors"
                    />
                    <button type="submit" className="px-5 bg-gradient-to-r from-[#00d9ff] to-[#7c3aed] text-white font-bold text-sm rounded-xl transition-all">
                      Access
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-center space-y-2">
                  <CheckCircle className="text-emerald-400 mx-auto" size={24} />
                  <p className="text-sm font-bold text-white">Syllabus Access Vector Dispatched!</p>
                  <p className="text-xs text-[#94a3b8]">Review incoming transmission sent to {roadmapEmail}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CORE SCHEDULING DIALOG MODAL (1-ON-1 CONSULTING) */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0a0e27]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="absolute inset-0" onClick={() => { setBookingModalOpen(false); setBookingSubmitted(false); }} />
          <div className="relative w-full max-w-xl bg-[#151b3b] border border-[#00d9ff]/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-extrabold text-white flex items-center gap-2">
                <Calendar className="text-[#00d9ff]" /> Scheduling Wizard
              </h3>
              <button onClick={() => { setBookingModalOpen(false); setBookingSubmitted(false); }} className="text-[#94a3b8] hover:text-white">
                <X size={20} />
              </button>
            </div>

            {!bookingSubmitted ? (
              <form onSubmit={(e) => { e.preventDefault(); setBookingSubmitted(true); }} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#94a3b8] mb-1 uppercase tracking-wider">Full Name *</label>
                    <input type="text" required value={bookingForm.name} onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})} className="w-full bg-[#0a0e27] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00d9ff]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#94a3b8] mb-1 uppercase tracking-wider">Delivery Email *</label>
                    <input type="email" required value={bookingForm.email} onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})} className="w-full bg-[#0a0e27] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00d9ff]" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#94a3b8] mb-1 uppercase tracking-wider">LinkedIn Profile Parameter</label>
                  <input type="url" placeholder="https://linkedin.com/in/..." value={bookingForm.linkedin} onChange={(e) => setBookingForm({...bookingForm, linkedin: e.target.value})} className="w-full bg-[#0a0e27] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#00d9ff]" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#94a3b8] mb-1 uppercase tracking-wider">Strategic Targets & Goals *</label>
                  <textarea required rows="3" value={bookingForm.goals} onChange={(e) => setBookingForm({...bookingForm, goals: e.target.value})} placeholder="Outline your technological transition roadmap intent..." className="w-full bg-[#0a0e27] border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-[#00d9ff]" />
                </div>

                <div className="p-4 bg-[#0a0e27] rounded-xl border border-white/5 flex justify-between items-center">
                  <div>
                    <span className="text-xs font-bold text-[#94a3b8] block">Global Escrow Rate</span>
                    <span className="text-xl font-black text-white">$75.00 USD</span>
                  </div>
                  <button type="submit" className="px-6 py-3 bg-gradient-to-r from-[#00d9ff] to-[#7c3aed] text-white font-bold text-sm rounded-xl shadow-md">
                    Proceed to Simulated Checkout
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-8 text-center space-y-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                <CheckCircle className="text-emerald-400 mx-auto" size={40} />
                <h4 className="text-xl font-bold text-white">Consulting Vector Established!</h4>
                <p className="text-sm text-[#94a3b8] max-w-sm mx-auto">
                  Booking confirmation transaction logs and access routes dispatched to <span className="text-white font-semibold">{bookingForm.email}</span>.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CORE CHECKOUT DIALOG MODAL (DIGITAL PACK CHECKLIST) */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#0a0e27]/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="absolute inset-0" onClick={() => { setPaymentModalOpen(false); setPaymentSubmitted(false); }} />
          <div className="relative w-full max-w-md bg-[#151b3b] border border-[#7c3aed]/30 rounded-2xl p-6 shadow-2xl space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Secure Asset Ledger</h3>
              <button onClick={() => { setPaymentModalOpen(false); setPaymentSubmitted(false); }} className="text-[#94a3b8] hover:text-white">
                <X size={20} />
              </button>
            </div>

            {!paymentSubmitted ? (
              <form onSubmit={(e) => { e.preventDefault(); setPaymentSubmitted(true); }} className="space-y-4">
                <div className="p-4 bg-[#0a0e27] rounded-xl border border-white/5 flex justify-between items-center">
                  <div>
                    <h4 className="text-sm font-bold text-white">AI/ML Career Transition Checklist</h4>
                    <span className="text-xs text-emerald-400 font-semibold block mt-0.5">Instant Digital Delivery Vector</span>
                  </div>
                  <span className="text-xl font-black text-white">$19.00</span>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#94a3b8] uppercase tracking-wider">Receipt Notification Destination</label>
                  <input 
                    type="email" 
                    required 
                    value={paymentEmail}
                    onChange={(e) => setPaymentEmail(e.target.value)}
                    placeholder="name@domain.com" 
                    className="w-full bg-[#0a0e27] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#7c3aed]" 
                  />
                </div>

                <button type="submit" className="w-full py-3.5 bg-gradient-to-r from-[#7c3aed] to-pink-500 text-white font-bold text-sm rounded-xl shadow-lg transition-transform hover:scale-[1.01]">
                  Complete Sandbox Purchase
                </button>
                <span className="block text-center text-xs text-[#94a3b8]">🔒 Standard 256-bit Secure Layer Interface Simulator</span>
              </form>
            ) : (
              <div className="p-6 text-center space-y-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                <CheckCircle className="text-emerald-400 mx-auto" size={32} />
                <h4 className="text-lg font-bold text-white">Transaction Verified!</h4>
                <p className="text-xs text-[#94a3b8]">Asset download keys routing to {paymentEmail}</p>
                <a 
                  href="https://notion.so" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a0e27] border border-emerald-500/30 text-white font-bold text-xs rounded-xl mx-auto"
                >
                  <Download size={14} /> Initialize Access Asset Pipeline
                </a>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}