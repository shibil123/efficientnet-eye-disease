import { Link } from 'react-router-dom';
import {
  Eye,
  ArrowRight,
  Activity,
  Shield,
  Brain,
  Clock,
  Upload,
  Cpu,
  BarChart3,
  AlertTriangle,
  ChevronRight,
  Stethoscope,
  GitBranch,
} from 'lucide-react';
import Disclaimer from '../components/common/Disclaimer';

const FEATURES = [
  {
    icon: <Activity size={24} className="text-teal-500" />,
    bg: 'bg-teal-50',
    title: 'Diabetic Retinopathy Detection',
    desc: 'Identify signs of diabetic retinopathy from high-resolution retinal fundus images using deep learning feature extraction.',
  },
  {
    icon: <Shield size={24} className="text-blue-500" />,
    bg: 'bg-blue-50',
    title: 'Glaucoma Screening',
    desc: 'Screen for glaucoma by analyzing optic disc and nerve fiber layer patterns in fundus photographs.',
  },
  {
    icon: <Brain size={24} className="text-purple-500" />,
    bg: 'bg-purple-50',
    title: 'AI-Assisted Image Analysis',
    desc: 'EfficientNet-based convolutional neural network trained on the ODIR-5K retinal fundus image dataset.',
  },
  {
    icon: <Clock size={24} className="text-emerald-500" />,
    bg: 'bg-emerald-50',
    title: 'Screening History',
    desc: 'Track all uploaded images, analysis statuses, and maintain a searchable history of screening records.',
  },
];

const WORKFLOW = [
  { icon: <Upload size={20} />, label: 'Upload Image', desc: 'Submit a retinal fundus photograph' },
  { icon: <Eye size={20} />, label: 'Image Validation', desc: 'Format and quality check' },
  { icon: <Cpu size={20} />, label: 'AI Analysis', desc: 'EfficientNet feature extraction' },
  { icon: <BarChart3 size={20} />, label: 'Results', desc: 'DR & Glaucoma predictions' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* ── Navbar ─────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center">
              <Eye size={22} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-navy-900 text-xl">EfficientNet-Based Eye Disease Detection</span>
              <span className="hidden sm:block text-xs text-gray-400 -mt-0.5">
                Using Retinal Fundus Images
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/about" className="btn-ghost text-sm hidden sm:flex">
              About
            </Link>
            <Link to="/dashboard" id="nav-dashboard-btn" className="btn-primary text-sm px-4 py-2">
              Dashboard
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-hero-gradient text-white">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-blue-600/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white/2 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: text */}
            <div className="animate-fade-in">

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                AI-Powered{' '}
                <span className="text-teal-300">Retinal</span>{' '}
                Disease Screening
              </h1>

              <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-xl">
                A research prototype designed to analyze retinal fundus images for signs of{' '}
                <strong className="text-white">Diabetic Retinopathy</strong> and{' '}
                <strong className="text-white">Glaucoma</strong> using deep learning. 
                Built on the ODIR-5K dataset with EfficientNet architecture.
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <Link to="/upload" id="hero-start-screening-btn" className="btn-primary text-base px-7 py-3.5">
                  Start Screening
                  <ArrowRight size={18} />
                </Link>
                <Link to="/dashboard" id="hero-explore-dashboard-btn"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 
                             border border-white/20 text-white font-semibold text-base
                             hover:bg-white/20 transition-all duration-200">
                  Explore Dashboard
                </Link>
              </div>

              {/* Quick stats */}
              <div className="flex flex-wrap gap-6 text-sm">
                {[
                  { label: 'ODIR-5K Dataset', value: '5,000+ images' },
                  { label: 'Target Diseases', value: 'DR + Glaucoma' },
                  { label: 'Model', value: 'EfficientNet' },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-white font-semibold">{s.value}</p>
                    <p className="text-white/50 text-xs mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: visual */}
            <div className="hidden lg:flex justify-center animate-slide-up">
              <div className="relative w-80 h-80">
                {/* Outer glow ring */}
                <div className="absolute inset-0 rounded-full bg-teal-400/20 animate-pulse-slow" />
                <div className="absolute inset-4 rounded-full bg-teal-400/10 animate-pulse-slow"
                  style={{ animationDelay: '0.5s' }} />

                {/* Eye circle */}
                <div className="absolute inset-8 rounded-full bg-navy-900/60 border border-teal-400/30
                               flex items-center justify-center backdrop-blur-sm">
                  <div className="relative">
                    <Eye size={80} className="text-teal-300 opacity-90" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-teal-500/40 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <div className="absolute -top-2 right-0 glass px-3 py-2 rounded-xl text-xs font-semibold text-white">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    EfficientNet B0
                  </div>
                </div>
                <div className="absolute bottom-4 -left-4 glass px-3 py-2 rounded-xl text-xs font-semibold text-white">
                  <div className="flex items-center gap-1.5">
                    <Activity size={12} className="text-teal-300" />
                    DR Detection
                  </div>
                </div>
                <div className="absolute bottom-16 -right-6 glass px-3 py-2 rounded-xl text-xs font-semibold text-white">
                  <div className="flex items-center gap-1.5">
                    <Shield size={12} className="text-blue-300" />
                    Glaucoma Screening
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Disclaimer ─────────────────────────────────────── */}
      <section className="bg-amber-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-xs text-amber-700">
            <AlertTriangle size={13} />
            <span>
              <strong>Medical Disclaimer:</strong> This application is a research prototype
              and is not intended to replace professional ophthalmological diagnosis.
            </span>
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-800 mb-3">Core Features</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A complete screening workflow powered by state-of-the-art deep learning architecture
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f, i) => (
              <div key={i} className="card-hover p-6">
                <div className={`w-12 h-12 rounded-2xl ${f.bg} flex items-center justify-center mb-4`}>
                  {f.icon}
                </div>
                <h3 className="font-semibold text-navy-800 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Workflow ────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-800 mb-3">How It Works</h2>
            <p className="text-gray-500 max-w-lg mx-auto">
              A four-step automated screening pipeline from image upload to disease prediction
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 max-w-4xl mx-auto">
            {WORKFLOW.map((step, i) => (
              <div key={i} className="flex flex-col md:flex-row items-center gap-4 flex-1">
                <div className="flex flex-col items-center text-center p-6 card flex-1 w-full">
                  <div className="w-14 h-14 rounded-2xl bg-teal-600 flex items-center justify-center mb-3 text-white">
                    {step.icon}
                  </div>
                  <div className="w-6 h-6 rounded-full bg-navy-800 text-white text-xs font-bold
                                  flex items-center justify-center mb-2">
                    {i + 1}
                  </div>
                  <h3 className="font-semibold text-navy-800 text-sm mb-1">{step.label}</h3>
                  <p className="text-xs text-gray-400">{step.desc}</p>
                </div>
                {i < WORKFLOW.length - 1 && (
                  <ArrowRight size={24} className="text-gray-300 flex-shrink-0 hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Project Overview ────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-navy-900 to-navy-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Project Overview</h2>
              <p className="text-white/70 leading-relaxed mb-6">
                This system uses a pre-trained EfficientNet architecture to classify retinal fundus 
                images from the ODIR-5K dataset. The goal is to provide an automated screening tool 
                for two major eye diseases that, if caught early, can prevent vision loss.
              </p>
              <div className="space-y-3">
                {[
                  { label: 'Dataset', value: 'ODIR-5K (5,000 retinal fundus images)' },
                  { label: 'Target', value: 'Diabetic Retinopathy & Glaucoma' },
                  { label: 'Architecture', value: 'EfficientNet-B0 / EfficientNet-B3' },
                  { label: 'Framework', value: 'PyTorch / FastAPI + React' },
                  { label: 'Status', value: '~40% implementation (Frontend Complete)' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <GitBranch size={14} className="text-teal-400 mt-1 flex-shrink-0" />
                    <div>
                      <span className="text-white/50 text-sm">{item.label}: </span>
                      <span className="text-white text-sm font-medium">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-teal-300 mb-4">Implementation Status</h3>
              {[
                { label: 'Frontend UI', pct: 90, color: 'teal' as const },
                { label: 'API Integration Layer', pct: 60, color: 'blue' as const },
                { label: 'Backend (FastAPI)', pct: 30, color: 'purple' as const },
                { label: 'EfficientNet Training', pct: 10, color: 'blue' as const },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white/70">{item.label}</span>
                    <span className="text-white font-semibold">{item.pct}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-400 to-teal-600"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-navy-800 mb-4">
            Ready to Explore?
          </h2>
          <p className="text-gray-500 mb-8">
            Navigate through the dashboard, upload retinal images, and experience the 
            planned screening workflow.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/upload" id="cta-start-screening-btn" className="btn-primary">
              Start Screening
              <ArrowRight size={18} />
            </Link>
            <Link to="/dashboard" id="cta-dashboard-btn" className="btn-secondary">
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="bg-navy-950 text-white/60 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Eye size={18} className="text-teal-400" />
              <span className="font-semibold text-white">EfficientNet-Based Eye Disease Detection</span>
              <span className="text-xs">— Using Retinal Fundus Images</span>
            </div>
            <div className="text-xs text-center sm:text-right">
              <p>EfficientNet-Based Eye Disease Detection | College Project</p>
              <p className="mt-1">Dataset: ODIR-5K | Architecture: EfficientNet B0/B3</p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10 text-center text-xs">
            <Disclaimer compact />
          </div>
        </div>
      </footer>
    </div>
  );
}
