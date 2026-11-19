import React, { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  Receipt,
  CalendarCheck,
  BarChart3,
  FileSpreadsheet,
  Building,
  Lock,
  Zap,
  ArrowRight,
  Calculator,
  Clock,
  Sparkles,
  TrendingUp,
  Download,
  Check,
  Users,
  Award,
  Play,
  RotateCcw,
  BadgeCheck,
  Eye,
  CheckSquare,
  Square,
  CreditCard,
  Send,
  Layers,
  Database,
  Briefcase,
  Sliders,
  Wallet,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { useAuth } from '../context/AuthContext';
import { COMPANY_INFO } from '../data/mockData';
import { usePageSeo } from '../hooks/usePageSeo';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  usePageSeo({
    title: 'The Complete Payroll & Workforce OS for Modern Companies | Alize',
    description: 'Automated gross-to-net payroll, statutory compliance, Form 16 DSC signing, biometric muster, and direct bank payout batches by Alize.',
    canonicalPath: '/',
  });

  // --- Dynamic Scrollspy Active Section State ---
  const [activeSection, setActiveSection] = useState<string>('features');

  useEffect(() => {
    const sectionIds = ['features', 'salary-engine', 'simulator', 'compliance', 'architecture', 'pricing'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[i]);
          return;
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Dynamic State: Interactive CTC & In-Hand Calculator ---
  const [annualCtc, setAnnualCtc] = useState<number>(1200000); // 12 LPA default
  const [taxRegime, setTaxRegime] = useState<'new' | 'old'>('new');
  const [statePt, setStatePt] = useState<'Karnataka' | 'Maharashtra' | 'Tamil Nadu' | 'Delhi'>('Karnataka');

  // --- Dynamic State: Live 7-Step Payroll Pipeline Simulation ---
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState(0); // 0 = idle, 1..7 = running
  const [simCompleted, setSimCompleted] = useState(false);

  // --- Dynamic State: Interactive Statutory Compliance Audit Checklist ---
  const [auditChecklist, setAuditChecklist] = useState({
    epfo: true,
    esic: true,
    pt: true,
    tds192: true,
  });

  // --- Dynamic State: Interactive Sample Payslip Modal ---
  const [showSamplePayslip, setShowSamplePayslip] = useState(false);

  // --- Dynamic Math: Live Salary Calculations ---
  const salaryBreakdown = useMemo(() => {
    const monthlyGross = Math.round(annualCtc / 12);
    // 50% Basic, 25% HRA, 25% Special Allowance
    const basic = Math.round(monthlyGross * 0.5);
    const hra = Math.round(monthlyGross * 0.25);
    const specialAllowance = monthlyGross - basic - hra;

    // EPF: 12% of Basic, capped at statutory ₹1,800 or 12%
    const epf = Math.min(1800, Math.round(basic * 0.12));

    // Professional Tax based on state
    let pt = 0;
    if (statePt === 'Karnataka') pt = monthlyGross > 15000 ? 200 : 0;
    else if (statePt === 'Maharashtra') pt = monthlyGross > 10000 ? 200 : 0;
    else if (statePt === 'Tamil Nadu') pt = monthlyGross > 15000 ? 208 : 0;
    else if (statePt === 'Delhi') pt = 0;

    // Approximate Monthly TDS under New vs Old Regime
    let annualTax = 0;
    if (taxRegime === 'new') {
      const taxableIncome = Math.max(0, annualCtc - 75000);
      if (taxableIncome <= 700000) {
        annualTax = 0;
      } else {
        if (taxableIncome > 1500000) {
          annualTax = 150000 + (taxableIncome - 1500000) * 0.3;
        } else if (taxableIncome > 1200000) {
          annualTax = 90000 + (taxableIncome - 1200000) * 0.2;
        } else if (taxableIncome > 1000000) {
          annualTax = 60000 + (taxableIncome - 1000000) * 0.15;
        } else if (taxableIncome > 700000) {
          annualTax = 20000 + (taxableIncome - 700000) * 0.1;
        }
        annualTax = Math.round(annualTax * 1.04);
      }
    } else {
      const taxableIncome = Math.max(0, annualCtc - 200000);
      if (taxableIncome <= 500000) {
        annualTax = 0;
      } else if (taxableIncome <= 1000000) {
        annualTax = 12500 + (taxableIncome - 500000) * 0.2;
      } else {
        annualTax = 112500 + (taxableIncome - 1000000) * 0.3;
      }
      annualTax = Math.round(annualTax * 1.04);
    }
    const monthlyTds = Math.round(annualTax / 12);
    const totalDeductions = epf + pt + monthlyTds;
    const takeHome = monthlyGross - totalDeductions;

    return {
      monthlyGross,
      basic,
      hra,
      specialAllowance,
      epf,
      pt,
      monthlyTds,
      annualTax,
      totalDeductions,
      takeHome,
    };
  }, [annualCtc, taxRegime, statePt]);

  // --- Dynamic Simulation Handlers ---
  const startSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimStep(1);
    setSimCompleted(false);

    let step = 1;
    const timer = setInterval(() => {
      step += 1;
      if (step <= 7) {
        setSimStep(step);
      } else {
        clearInterval(timer);
        setSimStep(7);
        setSimCompleted(true);
        setIsSimulating(false);
      }
    }, 550);
  };

  const resetSimulation = () => {
    setIsSimulating(false);
    setSimStep(0);
    setSimCompleted(false);
  };

  const toggleAuditItem = (key: keyof typeof auditChecklist) => {
    setAuditChecklist((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const complianceScore = useMemo(() => {
    const total = Object.values(auditChecklist).length;
    const active = Object.values(auditChecklist).filter(Boolean).length;
    return Math.round((active / total) * 100);
  }, [auditChecklist]);

  const formatINR = (val: number) => {
    return '₹' + val.toLocaleString('en-IN');
  };

  return (
    <div className="min-h-screen bg-[#FDFCFE] text-slate-900 flex flex-col font-sans selection:bg-[#7C3AED] selection:text-white relative overflow-x-clip">

      {/* ========================================================
          STICKY TOP NAVBAR WITH REAL-TIME SCROLLSPY
          ======================================================== */}
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-purple-100 shadow-[0_2px_15px_rgba(109,40,217,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6">
          {/* Logo & Brand Wordmark */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Alize Payroll Logo"
              className="w-10 h-10 rounded-xl object-contain shadow-sm group-hover:scale-105 transition-transform bg-white p-0.5 border border-purple-100"
            />
            <div className="flex items-center">
              <span className="text-[15px] sm:text-base font-black tracking-tight text-slate-900 uppercase font-heading leading-tight">
                ALIZE PAYROLL
              </span>
            </div>
          </Link>

          {/* Navigation Links with Active Scrollspy Highlighting */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-wider font-heading">
            <a
              href="#features"
              className={`transition-all duration-200 py-1 border-b-2 ${
                activeSection === 'features'
                  ? 'text-[#6D28D9] font-black border-[#6D28D9]'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Capabilities
            </a>
            <a
              href="#salary-engine"
              className={`transition-all duration-200 py-1 border-b-2 ${
                activeSection === 'salary-engine'
                  ? 'text-[#6D28D9] font-black border-[#6D28D9]'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Salary Engine
            </a>
            <a
              href="#simulator"
              className={`transition-all duration-200 py-1 border-b-2 ${
                activeSection === 'simulator'
                  ? 'text-[#6D28D9] font-black border-[#6D28D9]'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Pipeline Simulator
            </a>
            <a
              href="#compliance"
              className={`transition-all duration-200 py-1 border-b-2 ${
                activeSection === 'compliance'
                  ? 'text-[#6D28D9] font-black border-[#6D28D9]'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Statutory Matrix
            </a>
            <a
              href="#architecture"
              className={`transition-all duration-200 py-1 border-b-2 ${
                activeSection === 'architecture'
                  ? 'text-[#6D28D9] font-black border-[#6D28D9]'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Banking &amp; ERP
            </a>
            <a
              href="#pricing"
              className={`transition-all duration-200 py-1 border-b-2 ${
                activeSection === 'pricing'
                  ? 'text-[#6D28D9] font-black border-[#6D28D9]'
                  : 'text-slate-600 border-transparent hover:text-slate-900'
              }`}
            >
              Pricing
            </a>
          </nav>

          {/* Right Action Pill Group */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('/dashboard')}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                className="bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-black rounded-full px-5 py-2 shadow-md shadow-purple-500/20"
              >
                Launch Console
              </Button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('/login?tab=signin')}
                className="rounded-full bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] hover:from-[#5B21B6] hover:to-[#6D28D9] text-white font-extrabold text-xs sm:text-sm pl-5 pr-2 py-2 flex items-center gap-2 shadow-md shadow-purple-500/25 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
              >
                <span className="uppercase tracking-wider font-heading">Sign In</span>
                <div className="w-7 h-7 rounded-full bg-white text-[#6D28D9] flex items-center justify-center font-bold shadow-xs group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ========================================================
          HERO UNIT CONTAINER: EXACT 100VH VIEWPORT FIT
          Hero content vertically centered + Marquee docked at bottom.
          Ensures Marquee is 100% visible at screen bottom without scroll,
          and Section 2 is completely hidden until scrolling.
          ======================================================== */}
      <div className="min-h-[calc(100dvh-72px)] lg:h-[calc(100vh-72px)] flex flex-col justify-between relative overflow-hidden">
        {/* Soft ambient violet and emerald glows matching logo */}
        <div className="absolute top-1/4 right-5 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <section className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full py-4 lg:py-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center relative z-10">
            
            {/* Left Column (Col 7): High-Impact Copy, CTA & Social Proof */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              {/* Top Kicker Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-[#6D28D9] text-xs font-black uppercase tracking-wider font-heading border border-purple-200/80 shadow-xs">
                <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>NEXT-GEN PAYROLL &amp; WORKFORCE PLATFORM</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-1" />
              </div>

              {/* Headline */}
              <div className="relative">
                <h1 className="text-3xl sm:text-5xl lg:text-[46px] xl:text-[54px] font-black tracking-tight text-slate-950 font-heading leading-[1.06] uppercase">
                  <span>THE COMPLETE</span>{' '}
                  <span className="inline-block bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] text-white px-3 sm:px-4 py-0.5 rounded-2xl shadow-md shadow-purple-600/20">
                    PAYROLL
                  </span>
                  <br />
                  <span>&amp; WORKFORCE OS FOR</span>
                  <br />
                  <span className="bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-emerald-600 bg-clip-text text-transparent">
                    MODERN COMPANIES
                  </span>
                </h1>
              </div>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm lg:text-[15px] text-slate-600 leading-relaxed font-medium max-w-xl">
                Deterministic Gross-to-Net computation engine engineered for high-growth startups, scaleups, and modern companies. Complete automation for biometric muster synchronization, 7-step salary runs, statutory returns, and digital payslips.
              </p>

              {/* CTA Group */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/login?tab=signup')}
                  className="rounded-full bg-gradient-to-r from-[#6D28D9] via-[#7C3AED] to-[#6D28D9] hover:opacity-95 text-white font-black text-sm pl-7 pr-2 py-3 flex items-center justify-between sm:justify-center gap-3.5 shadow-lg shadow-purple-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
                >
                  <span className="uppercase tracking-wider font-heading">START FREE</span>
                  <div className="w-8 h-8 rounded-full bg-white text-[#6D28D9] flex items-center justify-center font-bold shadow-xs group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5 text-[#6D28D9]" />
                  </div>
                </button>

                <a
                  href="#simulator"
                  className="px-5 py-3 rounded-full border border-purple-200 hover:border-purple-300 bg-white hover:bg-purple-50/50 text-slate-800 text-xs sm:text-sm font-extrabold uppercase tracking-wider font-heading flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
                >
                  <Play className="w-3.5 h-3.5 text-[#6D28D9] fill-[#6D28D9]" />
                  <span>Watch Live Run</span>
                </a>
              </div>

              {/* Customer Avatars & Trust Banner */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3 border-t border-slate-200/80">
                <div className="flex -space-x-2.5 shrink-0">
                  <img
                    src="/images/hr_manager_smile.jpg"
                    alt="HR Leader"
                    className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm ring-1 ring-slate-200"
                  />
                  <img
                    src="/images/executive_client_photo.jpg"
                    alt="Enterprise Executive"
                    className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm ring-1 ring-slate-200"
                  />
                  <img
                    src="/images/tech_founder_avatar.jpg"
                    alt="Tech Leader"
                    className="w-9 h-9 rounded-full object-cover border-2 border-white shadow-sm ring-1 ring-slate-200"
                  />
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-black font-heading text-slate-900">
                      100% STATUTORY AUDIT PASS
                    </span>
                    <span className="text-amber-500 font-bold text-xs">★★★★★</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Trusted by 500+ Indian fast-growing companies, CAs &amp; HR Directors. Instant workspace setup.
                  </p>
                </div>
              </div>

              {/* 3 Quick Compliance Pill Tags */}
              <div className="flex flex-wrap gap-2 pt-0.5 text-[11px] font-bold text-slate-600 font-mono">
                <span className="bg-purple-50/80 text-purple-900 px-2.5 py-1 rounded-lg border border-purple-200 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> EPFO ECR 2.0 Ready
                </span>
                <span className="bg-purple-50/80 text-purple-900 px-2.5 py-1 rounded-lg border border-purple-200 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> Revised 115BAC Slabs
                </span>
                <span className="bg-emerald-50 text-emerald-900 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> Sub-4s Direct NEFT
                </span>
              </div>
            </div>

            {/* Right Column (Col 5): Live Enterprise Payout Console Showcase */}
            <div className="lg:col-span-5 relative mt-4 lg:mt-0">
              {/* Floating Top-Right Speed Badge */}
              <div className="absolute -top-3 right-1 sm:-right-2 z-20 px-3 py-1 bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 font-black text-[10px] sm:text-xs rounded-xl shadow-md border border-amber-200 flex items-center gap-1.5 font-heading">
                <Zap className="w-3 h-3 fill-slate-950" />
                <span>3.4s DISPATCH ENGINE</span>
              </div>

              {/* Floating Bottom-Left Stamp */}
              <div className="absolute -bottom-3.5 left-1 sm:-left-3 z-20 px-3 py-1.5 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-black text-[10px] sm:text-xs rounded-xl shadow-lg border border-emerald-400 uppercase font-heading flex items-center gap-1.5">
                <BadgeCheck className="w-3.5 h-3.5 text-white" />
                <span>PAID &amp; ZERO CALCULATION ERROR</span>
              </div>

              {/* Main Interactive Showcase Console Card */}
              <div className="rounded-3xl border border-purple-200/80 bg-white p-5 sm:p-5 lg:p-5 shadow-2xl shadow-purple-900/10 space-y-3.5 relative">
                {/* Card Header Bar */}
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-wider text-slate-800 font-heading">
                      OCTOBER 2026 SALARY RUN
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-50 text-[#6D28D9] border border-purple-200">
                    BATCH #AZ-9842
                  </span>
                </div>

                {/* Big Disbursed Amount Hero Banner */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 via-[#1E1B4B] to-slate-900 text-white shadow-inner space-y-0.5">
                  <div className="flex justify-between items-center text-[10px] font-bold text-purple-300 uppercase tracking-wider font-heading">
                    <span>Total Net Payout Released</span>
                    <span className="text-emerald-400 font-mono">100% RECONCILED</span>
                  </div>
                  <div className="text-2xl sm:text-3xl lg:text-[32px] font-black font-mono text-emerald-400 tabular-nums">
                    ₹18,42,600
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-300 font-medium pt-1 border-t border-white/10">
                    <span>124 Bank Accounts Dispatched</span>
                    <span className="text-amber-300 font-bold">Sub-4s Direct NEFT</span>
                  </div>
                </div>

                {/* Execution Status Checklist */}
                <div className="space-y-2">
                  {[
                    {
                      title: '124 Staff Attendance Synced',
                      detail: 'Biometric Muster & 3 Unpaid Leaves (LOP)',
                      icon: <Users className="w-3.5 h-3.5 text-[#6D28D9]" />,
                    },
                    {
                      title: 'EPFO ECR 2.0 Challan ₹1,48,200',
                      detail: 'Zero Penalty Guarantee · Labour Ministry Pass',
                      icon: <FileSpreadsheet className="w-3.5 h-3.5 text-[#6D28D9]" />,
                    },
                    {
                      title: 'HDFC Bank NEFT Disbursed',
                      detail: 'Bank-verified bulk payment batch verified',
                      icon: <Building className="w-3.5 h-3.5 text-emerald-600" />,
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs hover:bg-purple-50/40 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-2xs">
                          {item.icon}
                        </div>
                        <div>
                          <span className="font-bold text-slate-900 block font-heading text-[11px] leading-tight">
                            {item.title}
                          </span>
                          <span className="text-[10px] text-slate-500 font-medium leading-tight">
                            {item.detail}
                          </span>
                        </div>
                      </div>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    </div>
                  ))}
                </div>

                {/* Sample Live Employee Disbursed Rows */}
                <div className="pt-1.5 border-t border-slate-100 space-y-1.5">
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider font-heading block">
                    LIVE EMPLOYEE PAYOUT SAMPLES:
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="p-1.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-slate-900 block text-[10px]">Priya Sharma</span>
                        <span className="text-[9px] text-slate-500">Eng Lead</span>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-bold text-emerald-700 block text-[10px]">₹1,42,850</span>
                        <span className="text-[8px] bg-emerald-600 text-white font-bold px-1 rounded-xs">PAID ✓</span>
                      </div>
                    </div>

                    <div className="p-1.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-slate-900 block text-[10px]">Arun Kumar</span>
                        <span className="text-[9px] text-slate-500">UX Lead</span>
                      </div>
                      <div className="text-right">
                        <span className="font-mono font-bold text-emerald-700 block text-[10px]">₹98,200</span>
                        <span className="text-[8px] bg-emerald-600 text-white font-bold px-1 rounded-xs">PAID ✓</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Trust Bar in Card */}
                <div className="pt-0.5 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase font-heading">
                  <span>Tally Prime &amp; Zoho Sync Ready</span>
                  <span className="text-[#6D28D9]">Audit Pass 100%</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================
            INFINITE MARQUEE TICKER BAR (Brand Violet to Indigo Ribbon)
            Docked at the bottom of the viewport
            ======================================================== */}
        <div className="w-full bg-gradient-to-r from-[#5B21B6] via-[#6D28D9] to-[#4F46E5] text-white py-3 border-y border-purple-700/50 overflow-hidden relative shadow-md select-none shrink-0 z-10">
          <div className="animate-marquee flex items-center gap-8 whitespace-nowrap text-xs sm:text-sm font-black uppercase tracking-wider font-heading">
            {[1, 2, 3].map((set) => (
              <React.Fragment key={set}>
                <span className="flex items-center gap-2">
                  <span className="text-amber-300">⚡</span> AUTOMATED GROSS-TO-NET ENGINE
                </span>
                <span className="text-purple-300">★</span>
                <span className="flex items-center gap-2">
                  <span className="text-emerald-300">🎯</span> REVISED SECTION 115BAC COMPLIANT
                </span>
                <span className="text-purple-300">★</span>
                <span className="flex items-center gap-2">
                  <span className="text-cyan-300">🚀</span> UNIFIED EPFO ECR 2.0 &amp; ESIC RETURNS
                </span>
                <span className="text-purple-300">★</span>
                <span className="flex items-center gap-2">
                  <span className="text-amber-300">💼</span> DIRECT HDFC, ICICI, SBI NEFT BATCHES
                </span>
                <span className="text-purple-300">★</span>
                <span className="flex items-center gap-2">
                  <span className="text-emerald-300">📋</span> TALLY PRIME &amp; ZOHO BOOKS LEDGER SYNC
                </span>
                <span className="text-purple-300">★</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ========================================================
          SECTION 2: TWO-TONE BENTO GRID (CAPABILITIES & PRICING)
          ======================================================== */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF5FF]/60 via-white to-slate-50 border-b border-purple-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left Card: Workforce Attendance & Leave Muster */}
          <div className="bg-white rounded-3xl p-8 border border-purple-200/70 shadow-xl shadow-purple-900/5 flex flex-col justify-between space-y-6">
            <div>
              {/* Photo Frame with Sparkle */}
              <div className="relative mb-6 rounded-2xl overflow-hidden border border-slate-200 group">
                <img
                  src="/images/hr_manager_smile.jpg"
                  alt="HR Operations Director"
                  className="w-full h-64 object-cover object-top group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full text-[11px] font-black uppercase text-[#6D28D9] shadow-xs flex items-center gap-1.5 font-heading border border-purple-100">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Workforce Governance</span>
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 uppercase font-heading leading-tight mb-3">
                AUTOMATED ATTENDANCE &amp; LEAVE MUSTER
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium mb-6">
                Directly ingest biometric logs, geofenced mobile check-ins, and multi-tier leave workflows. Unpaid leaves (LOP), shift allowances, and overtime auto-compute before final payroll approval.
              </p>

              <button
                type="button"
                onClick={() => navigate('/login?tab=signup')}
                className="rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-extrabold text-xs pl-5 pr-2 py-2 flex items-center gap-2 shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer group"
              >
                <span className="uppercase tracking-wider font-heading">EXPLORE WORKFORCE ENGINE</span>
                <div className="w-6 h-6 rounded-full bg-white text-[#6D28D9] flex items-center justify-center font-bold">
                  <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            </div>

            {/* Circular Donut Metric Card */}
            <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-purple-100"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-[#6D28D9]"
                      strokeDasharray="40, 100"
                      strokeWidth="4"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-base font-black font-heading text-slate-900">40%</span>
                  </div>
                </div>
                <div>
                  <span className="text-xs font-black uppercase text-slate-800 font-heading block">
                    40% Reduction in Admin Bandwidth
                  </span>
                  <span className="text-[11px] text-slate-500 font-medium">
                    Eliminates manual attendance collation and Excel cross-checks.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card: Transparent Enterprise Pricing */}
          <div id="pricing" className="bg-gradient-to-br from-[#5B21B6] via-[#6D28D9] to-[#4338CA] text-white rounded-3xl p-8 shadow-2xl shadow-purple-900/20 flex flex-col justify-between space-y-8 relative overflow-hidden border border-purple-400/30">
            <div className="w-72 h-72 rounded-full bg-white/10 blur-2xl absolute -top-20 -right-20 pointer-events-none" />

            <div className="relative z-10 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-[11px] font-black uppercase tracking-wider font-heading">
                TRANSPARENT ENTERPRISE TIER
              </span>

              <div className="flex items-baseline gap-2">
                <span className="text-5xl sm:text-6xl font-black font-heading tracking-tight text-white">
                  ₹46
                </span>
                <span className="text-sm font-bold text-purple-200 uppercase tracking-wider font-heading">
                  / employee / mo
                </span>
              </div>

              <p className="text-xs sm:text-sm text-purple-100 font-medium leading-relaxed max-w-md">
                Predictable, volume-discounted pricing for high-growth Indian startups, tech enterprises, and multi-location businesses. Zero hidden maintenance retainers.
              </p>

              {/* 38% Donut Graphic inside purple card */}
              <div className="py-4 flex items-center gap-4 bg-white/10 backdrop-blur-xs p-4 rounded-2xl border border-white/20">
                <div className="relative w-16 h-16 shrink-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-white/20"
                      strokeWidth="4"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className="text-emerald-300"
                      strokeDasharray="38, 100"
                      strokeWidth="4"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-black font-heading text-white">38%</span>
                  </div>
                </div>
                <div>
                  <span className="text-xs font-black uppercase text-white font-heading block">
                    38% Lower Total Cost
                  </span>
                  <span className="text-[11px] text-purple-100 font-medium">
                    Compared to traditional outsourced CA payroll retainers.
                  </span>
                </div>
              </div>

              {/* Checklist */}
              <div className="space-y-2.5 pt-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-purple-200 font-heading block">
                  ALL-INCLUSIVE ENTERPRISE SUITE:
                </span>
                {[
                  'Gross-to-Net automated 7-step salary pipeline',
                  'Unified EPFO ECR 2.0 & ESIC monthly returns',
                  'State Professional Tax (KA, MH, TN, DL) schedules',
                  'Bulk Form 16 Part A & B with digital DSC signatures',
                  'Direct HDFC, ICICI, SBI NEFT/RTGS payment batches',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-bold text-white">
                    <div className="w-4 h-4 rounded-full bg-emerald-400 text-slate-900 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-slate-900 stroke-[3]" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 pt-4">
              <button
                type="button"
                onClick={() => navigate('/login?tab=signup')}
                className="w-full rounded-2xl bg-white text-[#6D28D9] hover:bg-purple-50 font-black text-sm py-3.5 px-6 shadow-lg transition-all hover:scale-102 active:scale-98 cursor-pointer uppercase tracking-wider font-heading flex items-center justify-center gap-2"
              >
                <span>DEPLOY WORKSPACE ACCOUNT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: STATUTORY ACCURACY ENGINE (BLUEPRINT GRID)
          ======================================================== */}
      <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F8FAFC] via-[#FAF5FF]/50 to-[#F8FAFC] border-b border-purple-100 relative overflow-hidden">
        {/* Soft statutory background watermarks */}
        <div className="absolute top-10 left-10 text-9xl font-black text-purple-200/20 select-none pointer-events-none font-mono">§</div>
        <div className="absolute bottom-10 right-10 text-9xl font-black text-indigo-200/20 select-none pointer-events-none font-mono">%</div>
        {/* Technical Blueprint Dot Grid & Ambient Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(#7C3AED_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-[0.06] pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-12">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-[#6D28D9] text-[11px] font-black uppercase tracking-wider font-heading border border-purple-200 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-[#6D28D9]" />
                Statutory Accuracy Engine
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 uppercase font-heading leading-tight">
                BUILT FOR MAXIMUM REGULATORY PRECISION &amp; SPEED
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed max-w-lg">
                Engineered with deterministic gross-to-net computation rules. Alize automatically accounts for Section 115BAC progressive slabs, Section 87A rebates, EPF 12% salary ceilings, and contractor withholding under Sections 194C &amp; 194J.
              </p>

              {/* Compliance Highlight Card */}
              <div className="flex items-center gap-3 p-3.5 bg-white/90 backdrop-blur-xs rounded-2xl border border-purple-200/80 shadow-md shadow-purple-900/5 max-w-md">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#6D28D9] flex items-center justify-center border border-purple-200 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-black uppercase text-[#6D28D9] tracking-wider font-heading">EPFO + ESIC + 115BAC</span>
                    <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-md">LIVE</span>
                  </div>
                  <p className="text-[11px] font-bold text-slate-700 leading-tight mt-0.5">
                    Deterministic zero-deviation rules. Central Labour Ministry 2026 codes baked into core runtime.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/login?tab=signup')}
                  className="rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-extrabold text-xs pl-6 pr-2 py-2.5 flex items-center gap-3 shadow-md shadow-purple-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer group"
                >
                  <span className="uppercase tracking-wider font-heading">START FREE</span>
                  <div className="w-7 h-7 rounded-full bg-white text-[#6D28D9] flex items-center justify-center font-bold">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              </div>
            </div>

            {/* Right: Mockup Card & Audit Pass Badge */}
            <div className="relative flex items-center justify-center pt-4 sm:pt-0">
              {/* Top-Right Badge */}
              <div className="absolute -top-3.5 right-1 sm:-right-2 z-20 bg-emerald-600 text-white font-black text-[10px] sm:text-[11px] px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-xl shadow-lg border border-emerald-400 uppercase font-heading flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>ZERO NOTICE GUARANTEE</span>
              </div>

              {/* Purple UI Mockup Card with Floating Tasks */}
              <div className="w-full max-w-md bg-gradient-to-br from-[#5B21B6] via-[#6D28D9] to-[#4338CA] rounded-3xl p-6 text-white shadow-2xl space-y-4 relative overflow-hidden border border-purple-400/30">
                <div className="flex items-center justify-between pb-3 border-b border-white/20">
                  <span className="text-xs font-black uppercase tracking-wider font-heading flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    ENTERPRISE CORE RUNTIME
                  </span>
                  <span className="text-[10px] font-mono font-bold bg-white/20 px-2 py-0.5 rounded-full">ACTIVE</span>
                </div>

                {/* Floating Task Pills */}
                <div className="space-y-2.5">
                  {[
                    { title: '124 Employees Synchronized', time: 'Biometric Muster Synced', icon: <Users className="w-4 h-4 text-[#6D28D9]" /> },
                    { title: 'EPFO ECR 2.0 Text File Ready', time: 'Challan ₹1,48,200', icon: <FileSpreadsheet className="w-4 h-4 text-[#6D28D9]" /> },
                    { title: 'HDFC Bank NEFT Disbursed', time: 'Sub-4s Execution Batch', icon: <Building className="w-4 h-4 text-emerald-600" /> },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-white text-slate-900 flex items-center justify-between shadow-xs transform hover:scale-102 transition-transform border border-slate-200"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
                          {item.icon}
                        </div>
                        <div>
                          <span className="text-xs font-bold font-heading block">{item.title}</span>
                          <span className="text-[10px] text-slate-400 font-medium">{item.time}</span>
                        </div>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3 Capability Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {/* Card 1 */}
            <div className="rounded-2xl border border-purple-200/70 bg-white p-6 shadow-md shadow-purple-900/5 flex flex-col justify-between hover:-translate-y-1 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#6D28D9] to-[#7C3AED] text-white flex flex-col items-center justify-center shrink-0 shadow-md shadow-purple-600/20">
                  <span className="text-xl font-black font-heading leading-none">99.9%</span>
                  <span className="text-[8px] font-bold uppercase tracking-wider text-purple-200">ACCURACY</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {['STATUTORY', '115BAC', 'EPFO 2.0'].map((tag) => (
                      <span key={tag} className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-purple-50 text-[#6D28D9] border border-purple-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h4 className="text-sm font-black text-slate-900 uppercase font-heading leading-tight">
                    DETERMINISTIC GROSS-TO-NET ENGINE
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    Calculates income tax TDS, Section 80 deductions, and state professional taxes with zero manual intervention.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-emerald-200/80 bg-white p-6 shadow-md shadow-emerald-900/5 flex flex-col justify-between hover:-translate-y-1 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-500 text-white flex flex-col items-center justify-center shrink-0 shadow-md shadow-emerald-600/20">
                  <span className="text-xl font-black font-heading leading-none">3.4s</span>
                  <span className="text-[8px] font-bold uppercase tracking-wider text-emerald-100">RUNTIME</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {['NEFT', 'RTGS', 'HDFC BATCH'].map((tag) => (
                      <span key={tag} className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h4 className="text-sm font-black text-slate-900 uppercase font-heading leading-tight">
                    HIGH-CONCURRENCY PAYOUT BATCHES
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    Processes hundreds of employee disbursements simultaneously and exports bank-approved bulk salary files.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-amber-200/80 bg-white p-6 shadow-md shadow-amber-900/5 flex flex-col justify-between hover:-translate-y-1 transition-all">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-white flex flex-col items-center justify-center shrink-0 shadow-md shadow-amber-600/20">
                  <span className="text-xl font-black font-heading leading-none">100%</span>
                  <span className="text-[8px] font-bold uppercase tracking-wider text-amber-100">AUDIT READY</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {['TALLY', 'ZOHO', 'FORM 16'].map((tag) => (
                      <span key={tag} className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h4 className="text-sm font-black text-slate-900 uppercase font-heading leading-tight">
                    MULTI-ENTITY &amp; CONTRACTOR SCALING
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                    Supports consolidated parent-subsidiary payroll, 194C/194J contractor TDS, and instant journal ledger export.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: INTERACTIVE CTC & IN-HAND SALARY ENGINE (MINT CANVAS)
          ======================================================== */}
      <section id="salary-engine" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF5FF] via-white to-slate-50 border-b border-purple-100 relative overflow-hidden">
        {/* Soft emerald currency glow */}
        <div className="absolute top-10 left-10 text-9xl font-black text-purple-200/20 select-none pointer-events-none font-mono">₹</div>
        <div className="absolute bottom-10 right-10 text-9xl font-black text-emerald-200/20 select-none pointer-events-none font-mono">₹</div>
        <div className="w-96 h-96 rounded-full bg-purple-300/15 blur-3xl absolute -top-20 -left-20 pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
            <div className="text-center md:text-left space-y-2">
              <span className="text-xs font-black text-[#6D28D9] uppercase tracking-wider flex items-center justify-center md:justify-start gap-1.5 font-heading">
                <Calculator className="w-4 h-4 text-[#6D28D9]" /> Interactive Salary Engine
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 uppercase font-heading">
                Indian In-Hand Salary &amp; Tax Simulator
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl">
                Test live Indian statutory payroll computation with revised Section 115BAC tax slabs, EPF 12% ceiling rules, and state professional taxes.
              </p>
            </div>

            <div className="hidden md:flex items-center gap-2.5 bg-purple-50 text-purple-900 px-4 py-2.5 rounded-2xl border border-purple-200 shadow-sm text-xs font-bold font-heading max-w-xs shrink-0">
              <Sparkles className="w-4 h-4 text-[#6D28D9] shrink-0" />
              <span>Deterministic Payout: What employees calculate here matches their bank deposit exactly.</span>
            </div>
          </div>

          <div className="rounded-3xl border border-purple-200/80 bg-white p-6 sm:p-8 shadow-xl shadow-purple-900/5">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Left Controls */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-black uppercase text-slate-800 font-heading flex items-center gap-1.5">
                      <span>Annual CTC (Cost to Company)</span>
                      <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full font-mono font-bold">Configurable</span>
                    </label>
                    <span className="text-2xl font-black font-mono text-[#6D28D9]">
                      {formatINR(annualCtc)}
                      <span className="text-xs text-slate-400 font-normal ml-1">/ yr</span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min={300000}
                    max={4800000}
                    step={50000}
                    value={annualCtc}
                    onChange={(e) => setAnnualCtc(Number(e.target.value))}
                    className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#6D28D9]"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1 font-bold">
                    <span>₹3.0 LPA</span>
                    <span>₹12.0 LPA (Default)</span>
                    <span>₹24.0 LPA</span>
                    <span>₹48.0 LPA</span>
                  </div>
                </div>

                {/* Quick Preset Badges */}
                <div>
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider font-heading block mb-2">
                    POPULAR INDIAN IT SALARY BANDS:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[600000, 900000, 1200000, 1800000, 2400000, 3600000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAnnualCtc(preset)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer border ${
                          annualCtc === preset
                            ? 'bg-[#6D28D9] text-white border-[#6D28D9] shadow-sm'
                            : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                        }`}
                      >
                        ₹{(preset / 100000).toFixed(1)} LPA
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tax Regime & PT State Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-[11px] font-black text-slate-700 uppercase mb-1.5 font-heading">
                      Income Tax Regime
                    </label>
                    <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-300">
                      <button
                        type="button"
                        onClick={() => setTaxRegime('new')}
                        className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                          taxRegime === 'new'
                            ? 'bg-white text-[#6D28D9] shadow-xs font-black'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        New (115BAC)
                      </button>
                      <button
                        type="button"
                        onClick={() => setTaxRegime('old')}
                        className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                          taxRegime === 'old'
                            ? 'bg-white text-[#6D28D9] shadow-xs font-black'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Old Regime
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black text-slate-700 uppercase mb-1.5 font-heading">
                      Professional Tax State
                    </label>
                    <select
                      value={statePt}
                      onChange={(e) => setStatePt(e.target.value as any)}
                      className="w-full h-[40px] px-3 text-xs font-bold rounded-xl border border-slate-300 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6D28D9]"
                    >
                      <option value="Karnataka">Karnataka (₹200/mo)</option>
                      <option value="Maharashtra">Maharashtra (₹200/mo)</option>
                      <option value="Tamil Nadu">Tamil Nadu (Slab-based)</option>
                      <option value="Delhi">Delhi (No PT)</option>
                    </select>
                  </div>
                </div>

                {/* Direct Bank Tag */}
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-200 font-heading">
                  <CreditCard className="w-4 h-4 text-emerald-600" />
                  <span>Direct Bank Dispatch Ready: Sub-4s bulk transfer batch ready for your bank on the 1st</span>
                </div>
              </div>

              {/* Right: Real-time Live Salary Slip Preview */}
              <div className="w-full lg:w-1/2 rounded-2xl bg-gradient-to-br from-purple-50/60 via-white to-emerald-50/40 p-6 border border-purple-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-purple-100">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#6D28D9] font-heading">
                      Estimated Monthly Take-Home (Net Pay)
                    </span>
                    <div className="text-3xl sm:text-4xl font-black font-mono text-emerald-600 tabular-nums mt-0.5">
                      {formatINR(salaryBreakdown.takeHome)}
                      <span className="text-xs text-slate-500 font-normal ml-1">/ month</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-400 font-heading">Gross Monthly</span>
                    <p className="text-sm font-black font-mono text-slate-800 tabular-nums">
                      {formatINR(salaryBreakdown.monthlyGross)}
                    </p>
                  </div>
                </div>

                {/* Multi-Segment Progress Bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-bold">
                    <span className="text-slate-700 font-heading">Salary Composition Ratio</span>
                    <span className="text-emerald-600 font-mono font-bold">
                      {Math.round((salaryBreakdown.takeHome / salaryBreakdown.monthlyGross) * 100)}% In-Hand
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden flex shadow-inner">
                    <div
                      style={{ width: `${(salaryBreakdown.basic / salaryBreakdown.monthlyGross) * 100}%` }}
                      className="bg-[#6D28D9] transition-all duration-300"
                      title="Basic Pay (50%)"
                    />
                    <div
                      style={{ width: `${(salaryBreakdown.hra / salaryBreakdown.monthlyGross) * 100}%` }}
                      className="bg-[#8B5CF6] transition-all duration-300"
                      title="HRA (25%)"
                    />
                    <div
                      style={{ width: `${(salaryBreakdown.specialAllowance / salaryBreakdown.monthlyGross) * 100}%` }}
                      className="bg-emerald-500 transition-all duration-300"
                      title="Special Allowance"
                    />
                    <div
                      style={{ width: `${(salaryBreakdown.totalDeductions / salaryBreakdown.monthlyGross) * 100}%` }}
                      className="bg-rose-500 transition-all duration-300"
                      title="Statutory Deductions (EPF + PT + TDS)"
                    />
                  </div>
                  <div className="flex flex-wrap gap-3 text-[10px] text-slate-500 font-medium pt-1">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#6D28D9]" /> Basic: {formatINR(salaryBreakdown.basic)}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" /> HRA: {formatINR(salaryBreakdown.hra)}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" /> Allowances: {formatINR(salaryBreakdown.specialAllowance)}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-rose-500" /> Deductions: {formatINR(salaryBreakdown.totalDeductions)}
                    </span>
                  </div>
                </div>

                {/* Deductions Breakdown Mini Table */}
                <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                  <div className="bg-white p-3 rounded-xl border border-purple-100 shadow-2xs">
                    <span className="text-[10px] font-bold text-slate-400 uppercase font-heading block">Monthly Earnings</span>
                    <div className="space-y-1 font-mono text-[11px] mt-1">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Basic (50%)</span>
                        <span className="font-semibold text-slate-900">{formatINR(salaryBreakdown.basic)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">HRA (25%)</span>
                        <span className="font-semibold text-slate-900">{formatINR(salaryBreakdown.hra)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Special Allowance</span>
                        <span className="font-semibold text-slate-900">{formatINR(salaryBreakdown.specialAllowance)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-rose-100 shadow-2xs">
                    <span className="text-[10px] font-bold text-rose-500 uppercase font-heading block">Statutory Deductions</span>
                    <div className="space-y-1 font-mono text-[11px] mt-1 text-rose-600">
                      <div className="flex justify-between">
                        <span>EPF (12%)</span>
                        <span className="font-semibold">-{formatINR(salaryBreakdown.epf)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Professional Tax</span>
                        <span className="font-semibold">-{formatINR(salaryBreakdown.pt)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated TDS</span>
                        <span className="font-semibold">-{formatINR(salaryBreakdown.monthlyTds)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons for Preview */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-800 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Auto-synced with Indian Tax Act Section 115BAC</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSamplePayslip(true)}
                      className="px-3.5 py-2 rounded-xl border border-purple-200 bg-white hover:bg-purple-50 text-[#6D28D9] text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs font-heading"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Preview Sample Payslip
                    </button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => navigate('/login?tab=signup')}
                      rightIcon={<ArrowRight className="w-3 h-3" />}
                      className="bg-[#6D28D9] hover:bg-[#5B21B6] text-xs font-bold font-heading rounded-xl"
                    >
                      Configure in App
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 5: LIVE 7-STEP RUN SIMULATOR (PIPELINE CONSOLE)
          ======================================================== */}
      <section id="simulator" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF5FF]/70 via-white to-[#FAF5FF]/40 text-slate-900 border-b border-purple-100 relative overflow-hidden">
        {/* Soft pipeline speed watermark */}
        <div className="absolute bottom-10 right-10 text-9xl font-black text-amber-400/15 select-none pointer-events-none font-mono">⚡</div>
        {/* Soft Ambient Glows */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="rounded-3xl border border-purple-200/80 bg-white p-6 sm:p-8 shadow-xl shadow-purple-900/5 relative overflow-hidden">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-[#6D28D9] border border-purple-200 text-[11px] font-black uppercase tracking-wider font-heading">
                    <Sparkles className="w-3.5 h-3.5 text-[#6D28D9]" />
                    Live Pipeline Simulator
                  </div>
                  <div className="px-3 py-1 bg-gradient-to-r from-amber-400 to-amber-300 text-slate-950 font-black text-xs rounded-xl shadow-sm border border-amber-200 flex items-center gap-1 font-heading">
                    <Zap className="w-3.5 h-3.5 fill-slate-950" />
                    <span>3.4s DISBURSEMENT</span>
                    <span className="text-[10px] font-sans font-semibold">(124 Employees)</span>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading uppercase">
                  Experience the 7-Step Automated Gross-to-Net Run
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl">
                  Execute live simulation to inspect how Alize processes 124 employees, calculates EPFO/ESIC/TDS, and creates bank payout batches in 3.4 seconds.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5 shrink-0">
                {simCompleted && (
                  <button
                    type="button"
                    onClick={resetSimulation}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-2 transition-all cursor-pointer font-heading shadow-xs"
                  >
                    <RotateCcw className="w-4 h-4 text-slate-500" />
                    Reset Run
                  </button>
                )}
                <button
                  type="button"
                  onClick={startSimulation}
                  disabled={isSimulating}
                  className={`px-6 py-2.5 rounded-xl text-white font-black text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer uppercase font-heading ${
                    isSimulating
                      ? 'bg-slate-400 cursor-not-allowed opacity-80'
                      : 'bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] hover:from-[#5B21B6] hover:to-[#6D28D9] hover:scale-105 active:scale-95 shadow-md shadow-purple-600/25 border border-purple-300'
                  }`}
                >
                  <Play className={`w-4 h-4 fill-white ${isSimulating ? 'animate-spin' : ''}`} />
                  {isSimulating ? `Processing Step ${simStep}/7...` : simCompleted ? 'Re-run Simulation' : 'Execute Live Run'}
                </button>
              </div>
            </div>

            {/* Simulation Real-time Progress Bar */}
            <div className="py-5 space-y-2">
              <div className="flex justify-between text-xs font-bold font-mono">
                <span className="text-slate-700 flex items-center gap-2 font-sans font-bold">
                  {isSimulating ? (
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
                  ) : simCompleted ? (
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  ) : (
                    <span className="inline-block w-2.5 h-2.5 rounded-full bg-slate-400" />
                  )}
                  Pipeline Execution: {isSimulating ? `Executing Stage ${simStep} of 7` : simCompleted ? '100% Disbursed & Reconciled' : 'Engine Ready'}
                </span>
                <span className="text-[#6D28D9] font-mono font-bold">
                  {simStep === 0 ? '0%' : simCompleted ? '100%' : `${Math.round((simStep / 7) * 100)}%`}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden shadow-inner border border-slate-200">
                <div
                  className="h-full bg-gradient-to-r from-[#6D28D9] via-indigo-500 to-emerald-500 transition-all duration-500 ease-out shadow-sm"
                  style={{ width: `${(simStep / 7) * 100}%` }}
                />
              </div>
            </div>

            {/* 7 Interactive Stage Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5 pt-2">
              {[
                { num: 1, title: 'Biometrics', desc: '124 staff attendance synced' },
                { num: 2, title: 'Leaves & LOP', desc: '3 unpaid leaves deducted' },
                { num: 3, title: 'PF & ESIC', desc: '₹1.48L ECR challan ready' },
                { num: 4, title: 'TDS (192)', desc: '115BAC taxes deducted' },
                { num: 5, title: 'Claims', desc: '₹34,500 approved expenses' },
                { num: 6, title: 'Bank Batch', desc: 'HDFC NEFT file generated' },
                { num: 7, title: 'Payslips', desc: 'Encrypted PDFs emailed' },
              ].map((stage) => {
                const isActive = simStep === stage.num;
                const isPast = simStep > stage.num || simCompleted;
                return (
                  <div
                    key={stage.num}
                    className={`p-3 rounded-2xl border text-xs transition-all duration-300 ${
                      isActive
                        ? 'border-purple-400 bg-purple-50/90 shadow-md shadow-purple-500/10 scale-102 ring-2 ring-purple-300'
                        : isPast
                        ? 'border-emerald-300 bg-emerald-50/80 text-emerald-950 shadow-2xs'
                        : 'border-slate-200 bg-slate-50/70 text-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center ${
                          isPast
                            ? 'bg-emerald-600 text-white font-black'
                            : isActive
                            ? 'bg-[#6D28D9] text-white animate-pulse'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {isPast ? '✓' : stage.num}
                      </span>
                      <span className="text-[9px] font-mono font-semibold uppercase text-slate-400">
                        Step {stage.num}
                      </span>
                    </div>
                    <h4
                      className={`font-bold font-heading leading-tight ${
                        isPast ? 'text-emerald-800' : isActive ? 'text-[#6D28D9]' : 'text-slate-800'
                      }`}
                    >
                      {stage.title}
                    </h4>
                    <p className={`text-[10px] mt-1 leading-snug ${
                      isPast ? 'text-emerald-700' : isActive ? 'text-slate-600' : 'text-slate-500'
                    }`}>
                      {stage.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Live Outcome Banner upon completion */}
            {simCompleted && (
              <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-[#6D28D9] to-indigo-600 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in border border-white/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white font-bold text-lg">
                    <CheckCircle2 className="w-6 h-6 text-emerald-300" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black font-heading uppercase">
                      October 2026 Payroll Run Completed in 3.4 Seconds!
                    </h4>
                    <p className="text-xs text-purple-100">
                      124 Employees Disbursed · Total Amount: ₹18,42,600 · Bank NEFT Batch Downloadable · Form 16 / Payslips Emailed
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSamplePayslip(true)}
                    className="px-4 py-2 rounded-xl bg-white text-[#6D28D9] hover:bg-purple-50 font-bold text-xs shadow-sm transition-all hover:scale-105 active:scale-95 cursor-pointer font-heading"
                  >
                    View Sample Payslip
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/login?tab=signup')}
                    className="px-4 py-2 rounded-xl bg-slate-900/60 hover:bg-slate-900 text-white font-bold text-xs border border-white/30 transition-all hover:scale-105 active:scale-95 cursor-pointer font-heading"
                  >
                    Deploy in Your Company &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 6: STATUTORY COMPLIANCE AUDIT HEALTH CHECK
          ======================================================== */}
      <section id="compliance" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF5FF] via-white to-slate-50 border-b border-purple-100 relative overflow-hidden">
        {/* Soft compliance audit pass watermark */}
        <div className="absolute top-10 left-10 text-9xl font-black text-emerald-200/25 select-none pointer-events-none font-mono">✓</div>
        <div className="absolute bottom-10 right-10 text-9xl font-black text-purple-200/20 select-none pointer-events-none font-mono">100%</div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="rounded-3xl border border-purple-200/80 bg-white p-6 sm:p-8 shadow-xl shadow-purple-900/5">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-xl space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-black uppercase tracking-wider font-heading block">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  Statutory Compliance Health Meter
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading uppercase">
                  Is Your Workplace 100% Indian Statutory Audit-Ready?
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  Toggle your current payroll processes to verify regulatory risk exposure under Indian labour codes and Income Tax Act rules.
                </p>

                <div className="inline-flex items-center gap-2 bg-purple-50 px-3 py-1.5 rounded-xl border border-purple-200">
                  <BadgeCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-xs font-bold text-purple-900">100% Protection against Central Labour Department &amp; IT notices</span>
                </div>
              </div>

              {/* Score Ring Display */}
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-purple-50/60 border border-purple-200 shadow-sm shrink-0">
                <div className="text-center">
                  <span className={`text-4xl font-black font-mono tabular-nums ${
                    complianceScore === 100 ? 'text-emerald-600' : complianceScore >= 75 ? 'text-amber-600' : 'text-rose-600'
                  }`}>
                    {complianceScore}%
                  </span>
                  <span className="block text-[10px] uppercase font-black text-slate-500 mt-0.5 font-heading">Audit Readiness</span>
                </div>
                <div className="border-l border-slate-200 pl-4 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      complianceScore === 100 ? 'bg-emerald-500 animate-pulse' : complianceScore >= 75 ? 'bg-amber-500' : 'bg-rose-500'
                    }`} />
                    <span className="text-xs font-black text-slate-900 font-heading">
                      {complianceScore === 100 ? 'Zero Regulatory Liability' : complianceScore >= 75 ? 'Moderate Audit Risk' : 'High Penalty Exposure'}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-600 font-medium">
                    {complianceScore === 100
                      ? '100% EPFO ECR 2.0, ESIC, State PT & Section 192 compliant.'
                      : 'Risk of EPFO 14B damages, interest penalties & IT Dept notices.'}
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Interactive Toggle Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
              {[
                {
                  key: 'epfo' as const,
                  title: 'EPFO ECR 2.0 Automation',
                  act: 'Employees Provident Funds Act 1952',
                  risk: 'Penalty up to 25% under Section 14B + 12% interest',
                },
                {
                  key: 'esic' as const,
                  title: 'ESIC Monthly Return',
                  act: 'ESI Act 1948 (Wage Ceiling ₹21,000)',
                  risk: 'Damages under Regulation 31C for late contributions',
                },
                {
                  key: 'pt' as const,
                  title: 'State Professional Tax',
                  act: 'State PT Acts (KA, MH, TN, DL, etc.)',
                  risk: 'Compounding monthly interest & employer liability',
                },
                {
                  key: 'tds192' as const,
                  title: 'Income Tax TDS (Section 192)',
                  act: 'Finance Act 2026 (Revised 115BAC Slabs)',
                  risk: 'Section 201(1A) 1.5% monthly interest on delay',
                },
              ].map((item) => {
                const isChecked = auditChecklist[item.key];
                return (
                  <div
                    key={item.key}
                    onClick={() => toggleAuditItem(item.key)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer select-none ${
                      isChecked
                        ? 'border-emerald-600 bg-emerald-50/60 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-heading">
                        Statutory Rule
                      </span>
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-300" />
                      )}
                    </div>
                    <h4 className="font-bold text-slate-900 text-xs font-heading">{item.title}</h4>
                    <p className="text-[10px] text-slate-500 font-medium mt-1 leading-snug">{item.act}</p>
                    <div className="mt-3 pt-2 border-t border-slate-100 text-[9px] font-bold text-slate-500">
                      <span className={isChecked ? 'text-emerald-700 font-black' : 'text-rose-600'}>
                        {isChecked ? '✓ Automated in Alize' : item.risk}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 7: CONNECTED BANKING & ENTERPRISE ARCHITECTURE
          ======================================================== */}
      <section id="architecture" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF5FF]/60 via-white to-slate-50 border-b border-purple-100 relative overflow-hidden">
        {/* Soft banking transfer watermarks */}
        <div className="absolute top-10 left-10 text-9xl font-black text-purple-200/20 select-none pointer-events-none font-mono">⇄</div>
        <div className="absolute bottom-10 right-10 text-9xl font-black text-indigo-200/20 select-none pointer-events-none font-mono">🏛</div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6D28D9] to-[#7C3AED] text-white shadow-md mx-auto">
              <Building className="w-7 h-7" />
            </div>

            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 uppercase font-heading leading-tight tracking-tight">
              CONNECTED BANKING &amp; ENTERPRISE ARCHITECTURE
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed max-w-xl mx-auto">
              Directly connect your corporate bank accounts and general ledgers for seamless, audit-ready financial operations.
            </p>

            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => navigate('/login?tab=signup')}
                className="rounded-full bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-extrabold text-xs pl-6 pr-2 py-2.5 flex items-center gap-3 shadow-md shadow-purple-600/25 transition-all hover:scale-105 active:scale-95 cursor-pointer group"
              >
                <span className="uppercase tracking-wider font-heading">CONNECT BANKING CONSOLE</span>
                <div className="w-7 h-7 rounded-full bg-white text-[#6D28D9] flex items-center justify-center font-bold">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </div>
          </div>

          {/* 3 Purple & Indigo Feature Box Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="rounded-3xl bg-gradient-to-br from-[#5B21B6] to-[#6D28D9] text-white p-7 shadow-xl shadow-purple-900/10 border border-purple-400/20 flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 text-white flex items-center justify-center text-2xl border border-white/20">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black uppercase font-heading leading-tight">
                  DIRECT BANK DISBURSEMENTS
                </h3>
                <p className="text-xs text-purple-100 font-medium leading-relaxed">
                  Direct integration with HDFC, ICICI, Axis, SBI, and RazorpayX for sub-5-minute salary batch processing with real-time payout tracking and zero bounce liability.
                </p>
              </div>
              <div className="pt-4 border-t border-white/20 flex items-center gap-2 text-[11px] font-bold text-white uppercase tracking-wider font-heading">
                <span>Instant Bank NEFT &amp; RTGS</span>
                <span>→</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="rounded-3xl bg-gradient-to-br from-[#5B21B6] to-[#6D28D9] text-white p-7 shadow-xl shadow-purple-900/10 border border-purple-400/20 flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 text-white flex items-center justify-center text-2xl border border-white/20">
                  <BarChart3 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black uppercase font-heading leading-tight">
                  GENERAL LEDGER &amp; ERP SYNC
                </h3>
                <p className="text-xs text-purple-100 font-medium leading-relaxed">
                  Seamless journal voucher exports to Tally Prime, Zoho Books, SAP, and QuickBooks in one click. Eliminate double-entry reconciliation between HR and Accounts.
                </p>
              </div>
              <div className="pt-4 border-t border-white/20 flex items-center gap-2 text-[11px] font-bold text-white uppercase tracking-wider font-heading">
                <span>Tally Prime &amp; Zoho Sync</span>
                <span>→</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="rounded-3xl bg-gradient-to-br from-[#5B21B6] to-[#6D28D9] text-white p-7 shadow-xl shadow-purple-900/10 border border-purple-400/20 flex flex-col justify-between space-y-6 hover:-translate-y-1 transition-transform">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 text-white flex items-center justify-center text-2xl border border-white/20">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black uppercase font-heading leading-tight">
                  MAKER-CHECKER GOVERNANCE
                </h3>
                <p className="text-xs text-purple-100 font-medium leading-relaxed">
                  Dual authorization protocols ensuring payroll calculations initiated by HR are formally approved by Finance Officers before bank release. Complete audit logging.
                </p>
              </div>
              <div className="pt-4 border-t border-white/20 flex items-center gap-2 text-[11px] font-bold text-white uppercase tracking-wider font-heading">
                <span>Dual Approval Protocol</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 8: PRE-FOOTER CTA BANNER
          ======================================================== */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        <div className="rounded-3xl bg-gradient-to-br from-[#FAF5FF] via-purple-50/50 to-white border border-purple-200 p-8 sm:p-14 text-center relative overflow-hidden shadow-xl shadow-purple-900/5">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6D28D9] to-[#7C3AED] text-white shadow-md mb-4">
            <Zap className="w-8 h-8 fill-white" />
          </div>

          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 uppercase font-heading leading-[0.98] tracking-tight max-w-3xl mx-auto">
            DEPLOY ALIZE ENTERPRISE IN YOUR COMPANY
          </h2>

          {/* Feature Badges */}
          <div className="mt-8 mb-6 inline-flex flex-wrap items-center justify-center gap-3 bg-slate-900 text-white px-5 py-3 rounded-full text-xs font-black uppercase font-heading shadow-md">
            <span className="flex items-center gap-1.5 text-purple-300">
              <Check className="w-4 h-4 text-emerald-400" /> Biometric Muster Sync
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1.5 text-purple-300">
              <Check className="w-4 h-4 text-emerald-400" /> 1-Click Bank NEFT
            </span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1.5 text-purple-300">
              <Check className="w-4 h-4 text-emerald-400" /> Instant Form 16 DSC
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => navigate('/login?tab=signup')}
              className="rounded-full bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] hover:from-[#5B21B6] hover:to-[#6D28D9] text-white font-black text-sm pl-8 pr-2.5 py-3.5 flex items-center gap-4 shadow-lg shadow-purple-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer group uppercase font-heading"
            >
              <span>START FREE</span>
              <div className="w-8 h-8 rounded-full bg-white text-[#6D28D9] flex items-center justify-center font-bold">
                <ArrowRight className="w-4 h-4" />
              </div>
            </button>
            <button
              type="button"
              onClick={() => navigate('/login?tab=signin')}
              className="rounded-full bg-white hover:bg-slate-50 text-slate-900 border border-purple-200 font-black text-sm px-7 py-3.5 shadow-xs transition-all hover:scale-105 active:scale-95 cursor-pointer uppercase font-heading"
            >
              SIGN IN TO CONSOLE
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 9: DEEP ELEGANT FOOTER
          ======================================================== */}
      <footer className="mt-auto bg-[#0F172A] text-white pt-16 pb-8 border-t border-purple-900/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-8 mb-12 relative z-10">
          {/* Brand Info */}
          <div className="col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt="Alize Payroll Logo"
                className="w-10 h-10 rounded-xl object-contain bg-white p-0.5 shadow-sm"
              />
              <span className="font-black text-lg tracking-tight uppercase font-heading">
                ALIZE PAYROLL
              </span>
            </div>
            <p className="text-xs text-slate-300 max-w-sm font-medium leading-relaxed">
              The intelligent payroll, HR, and workforce operations platform engineered for modern, fast-growing companies. Automate salary disbursements, biometric muster sync, and regulatory compliance on auto-pilot.
            </p>
          </div>

          {/* Column 1: Product */}
          <div>
            <h4 className="font-black text-xs uppercase tracking-wider mb-3 font-heading text-white">
              Product
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-400">
              <li><a href="#salary-engine" className="hover:text-purple-300 transition-colors">Salary Engine</a></li>
              <li><a href="#simulator" className="hover:text-purple-300 transition-colors">7-Step Simulator</a></li>
              <li><a href="#compliance" className="hover:text-purple-300 transition-colors">Statutory Health</a></li>
              <li><a href="#architecture" className="hover:text-purple-300 transition-colors">Banking &amp; ERP</a></li>
              <li><Link to="/login?tab=signup" className="hover:text-purple-300 transition-colors">Free Trial</Link></li>
            </ul>
          </div>

          {/* Column 2: Statutory */}
          <div>
            <h4 className="font-black text-xs uppercase tracking-wider mb-3 font-heading text-white">
              Statutory
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-400">
              <li>EPFO ECR 2.0</li>
              <li>ESIC Portal Return</li>
              <li>Section 115BAC TDS</li>
              <li>State Professional Tax</li>
              <li>Form 16 DSC Generator</li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="font-black text-xs uppercase tracking-wider mb-3 font-heading text-white">
              Company
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-400">
              <li><Link to="/login?tab=signin" className="hover:text-purple-300 transition-colors">Sign In</Link></li>
              <li><Link to="/login?tab=signup" className="hover:text-purple-300 transition-colors">Register</Link></li>
              <li>Security &amp; Encryption</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>

        {/* Marquee Banner */}
        <div className="py-6 border-y border-white/10 overflow-hidden relative select-none opacity-80">
          <div className="animate-marquee flex items-center gap-6 whitespace-nowrap text-2xl sm:text-4xl font-black uppercase tracking-tight font-heading text-white/90">
            {[1, 2, 3].map((idx) => (
              <React.Fragment key={idx}>
                <span>ENTERPRISE PAYROLL INFRASTRUCTURE</span>
                <span className="text-purple-400">★</span>
                <span>AUTOMATED STATUTORY WORKFORCE OS</span>
                <span className="text-emerald-400">★</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-medium relative z-10">
          <div>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved. Built for Modern Companies.
          </div>
          <div className="flex items-center gap-6">
            <span>ISO 27001 Certified</span>
            <span>256-Bit SSL Encrypted</span>
            <span>Bank-Grade Payouts</span>
          </div>
        </div>
      </footer>

      {/* ========================================================
          INTERACTIVE SAMPLE PAYSLIP PREVIEW MODAL
          ======================================================== */}
      {showSamplePayslip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-purple-100 overflow-y-auto max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.png"
                  alt="Company Logo"
                  className="w-10 h-10 rounded-xl object-contain bg-white p-0.5 shadow-xs border border-purple-100"
                />
                <div>
                  <h3 className="text-sm font-black text-slate-900 uppercase font-heading leading-tight">
                    {COMPANY_INFO.name}
                  </h3>
                  <p className="text-[10px] text-slate-500">
                    {COMPANY_INFO.address}, Bengaluru, Karnataka - {COMPANY_INFO.pincode}
                  </p>
                  <p className="text-[9px] font-mono text-slate-400">
                    CIN: {COMPANY_INFO.cin} · TAN: {COMPANY_INFO.tan}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-[#6D28D9] bg-purple-100 px-2.5 py-1 rounded-full uppercase tracking-wider font-heading">
                CONFIDENTIAL PAYSLIP
              </span>
            </div>

            {/* Employee Meta Details */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-purple-50/50 rounded-2xl border border-purple-100 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Employee</span>
                <span className="font-bold text-slate-900">Priya Sharma</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Designation</span>
                <span className="font-bold text-slate-900">Engineering Lead</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Pay Period</span>
                <span className="font-mono font-bold text-slate-900">Oct 2026</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold block uppercase">Bank Transfer</span>
                <span className="font-mono font-bold text-emerald-600">HDFC •••• 9842</span>
              </div>
            </div>

            {/* Two Column Earnings & Deductions Table */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Earnings */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
                <div className="bg-purple-100/60 px-3 py-2 font-black text-purple-900 uppercase text-[11px] font-heading flex justify-between">
                  <span>Earnings Component</span>
                  <span>Amount (₹)</span>
                </div>
                <div className="divide-y divide-slate-100 p-3 space-y-2">
                  <div className="flex justify-between text-slate-700">
                    <span>Basic Salary (50%)</span>
                    <span className="font-mono font-semibold tabular-nums">{formatINR(salaryBreakdown.basic)}</span>
                  </div>
                  <div className="flex justify-between text-slate-700 pt-1.5">
                    <span>House Rent Allowance (HRA)</span>
                    <span className="font-mono font-semibold tabular-nums">{formatINR(salaryBreakdown.hra)}</span>
                  </div>
                  <div className="flex justify-between text-slate-700 pt-1.5">
                    <span>Special Allowance</span>
                    <span className="font-mono font-semibold tabular-nums">{formatINR(salaryBreakdown.specialAllowance)}</span>
                  </div>
                  <div className="flex justify-between font-black text-purple-900 pt-2 border-t border-slate-200 font-heading">
                    <span>Total Gross Earnings</span>
                    <span className="font-mono tabular-nums">{formatINR(salaryBreakdown.monthlyGross)}</span>
                  </div>
                </div>
              </div>

              {/* Deductions */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden text-xs">
                <div className="bg-rose-100/60 px-3 py-2 font-black text-rose-700 uppercase text-[11px] font-heading flex justify-between">
                  <span>Deduction Component</span>
                  <span>Amount (₹)</span>
                </div>
                <div className="divide-y divide-slate-100 p-3 space-y-2">
                  <div className="flex justify-between text-slate-700">
                    <span>Provident Fund (EPF 12%)</span>
                    <span className="font-mono font-semibold tabular-nums text-rose-600">-{formatINR(salaryBreakdown.epf)}</span>
                  </div>
                  <div className="flex justify-between text-slate-700 pt-1.5">
                    <span>Professional Tax ({statePt})</span>
                    <span className="font-mono font-semibold tabular-nums text-rose-600">-{formatINR(salaryBreakdown.pt)}</span>
                  </div>
                  <div className="flex justify-between text-slate-700 pt-1.5">
                    <span>Income Tax (TDS Section 192)</span>
                    <span className="font-mono font-semibold tabular-nums text-rose-600">-{formatINR(salaryBreakdown.monthlyTds)}</span>
                  </div>
                  <div className="flex justify-between font-black text-rose-800 pt-2 border-t border-slate-200 font-heading">
                    <span>Total Deductions</span>
                    <span className="font-mono tabular-nums">-{formatINR(salaryBreakdown.totalDeductions)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Net Salary Highlight */}
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 block font-heading">
                  Net Salary Disbursed to Bank
                </span>
                <span className="text-2xl sm:text-3xl font-black font-mono text-emerald-700 tabular-nums">
                  {formatINR(salaryBreakdown.takeHome)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-white px-3 py-1.5 rounded-xl border border-emerald-200 shadow-xs">
                <BadgeCheck className="w-4 h-4 text-emerald-600" />
                <span>Digitally Verified &amp; Encrypted</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowSamplePayslip(false)}
              >
                Close Preview
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setShowSamplePayslip(false);
                  navigate('/login?tab=signup');
                }}
                rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
                className="bg-[#6D28D9] hover:bg-[#5B21B6]"
              >
                Start Free Trial &amp; Generate Real Payslips
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
