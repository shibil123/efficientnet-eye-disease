import {
  Activity,
  Eye,
  Brain,
  Database,
  ArrowDown,
  CheckCircle2,
  Clock,
  BookOpen,
  Cpu,
  BarChart3,
  ChevronRight,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Disclaimer from '../components/common/Disclaimer';

const PIPELINE_STEPS = [
  {
    icon: <Eye size={20} className="text-white" />,
    label: 'Retinal Fundus Image',
    desc: 'High-resolution color fundus photograph from ODIR-5K dataset',
    color: 'bg-teal-600',
    status: 'proposed',
  },
  {
    icon: <Activity size={20} className="text-white" />,
    label: 'Image Preprocessing',
    desc: 'Resize, normalize, CLAHE enhancement, augmentation',
    color: 'bg-blue-600',
    status: 'proposed',
  },
  {
    icon: <Cpu size={20} className="text-white" />,
    label: 'EfficientNet Feature Extraction',
    desc: 'Transfer learning from ImageNet-pretrained EfficientNet-B0/B3',
    color: 'bg-purple-600',
    status: 'proposed',
  },
  {
    icon: <Brain size={20} className="text-white" />,
    label: 'Disease Classification',
    desc: 'Custom classification head for multi-label prediction',
    color: 'bg-indigo-600',
    status: 'proposed',
  },
  {
    icon: <BarChart3 size={20} className="text-white" />,
    label: 'DR & Glaucoma Results',
    desc: 'Binary predictions with sigmoid confidence scores',
    color: 'bg-emerald-600',
    status: 'proposed',
  },
];

const COMPLETED_FEATURES = [
  'Landing page with project overview and workflow diagram',
  'Responsive dashboard with stats cards and charts',
  'Image upload with drag-and-drop and file validation',
  'Image preview with filename and dimension display',
  'Analysis results page with pending-model state',
  'Screening history with search and filter',
  'React Router navigation between all 6 pages',
  'API service layer with offline fallback',
  'TypeScript types for all data structures',
  'Demo data with clear "Demonstration" labels',
];

const FUTURE_FEATURES = [
  'Train EfficientNet-B0/B3 on ODIR-5K dataset',
  'Complete dataset label verification at eye level',
  'Implement image preprocessing pipeline (CLAHE, normalization)',
  'Evaluate DR and Glaucoma classification separately',
  'Integrate trained model with FastAPI backend',
  'Connect PostgreSQL database for real screening records',
  'Implement JWT authentication for researcher access',
  'Add Grad-CAM visualization for explainability',
  'Deploy to cloud (Render / Railway / VPS)',
  'Full end-to-end testing and clinical validation',
];

export default function AboutPage() {
  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="section-title">About the Project</h1>
          <p className="section-subtitle">
            EfficientNet-Based Eye Disease Detection Using Retinal Fundus Images
          </p>
        </div>

        <Disclaimer />

        {/* Disease info */}
        <section className="grid sm:grid-cols-2 gap-4">
          <div className="card border-t-4 border-teal-500">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center">
                <Activity size={20} className="text-teal-600" />
              </div>
              <h2 className="font-bold text-navy-800">Diabetic Retinopathy</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Diabetic Retinopathy (DR) is a diabetes complication that affects the eyes.
              It is caused by damage to blood vessels in the retina and is the leading
              cause of blindness in working-age adults worldwide.
            </p>
            <div className="space-y-1">
              {['Microaneurysms', 'Hemorrhages', 'Exudates', 'Neovascularization'].map((s) => (
                <div key={s} className="flex items-center gap-2 text-xs text-gray-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  {s}
                </div>
              ))}
            </div>
          </div>

          <div className="card border-t-4 border-blue-500">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                <Eye size={20} className="text-blue-600" />
              </div>
              <h2 className="font-bold text-navy-800">Glaucoma</h2>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              Glaucoma is a group of eye diseases that damage the optic nerve.
              It is the second leading cause of blindness globally. Early detection
              through fundus image analysis can help prevent irreversible vision loss.
            </p>
            <div className="space-y-1">
              {['Optic disc cupping', 'Increased cup-to-disc ratio', 'Nerve fiber thinning', 'Visual field loss'].map((s) => (
                <div key={s} className="flex items-center gap-2 text-xs text-gray-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {s}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why early screening */}
        <section className="card bg-gradient-to-br from-navy-50 to-teal-50 border border-teal-100">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={18} className="text-teal-600" />
            <h2 className="font-bold text-navy-800">Why Early Screening Matters</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Both Diabetic Retinopathy and Glaucoma are asymptomatic in early stages — patients 
            may not notice vision changes until significant damage has occurred. Early detection 
            through systematic fundus screening can dramatically reduce the risk of permanent 
            vision loss. AI-assisted screening can extend diagnostic reach in resource-limited settings.
          </p>
        </section>

        {/* Retinal fundus images */}
        <section className="card">
          <div className="flex items-center gap-2 mb-3">
            <Eye size={18} className="text-navy-600" />
            <h2 className="font-bold text-navy-800">What Are Retinal Fundus Images?</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            A retinal fundus image is a color photograph of the interior surface of the eye — 
            the retina, optic disc, macula, and blood vessels. Captured using a fundus camera, 
            these images allow clinicians and AI models to identify pathological changes 
            associated with DR, Glaucoma, and other conditions.
          </p>
          <div className="grid sm:grid-cols-3 gap-3 text-center">
            {['ODIR-5K Dataset', '5,000+ Images', '8 Disease Classes'].map((stat) => (
              <div key={stat} className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
                <p className="text-sm font-semibold text-navy-700">{stat}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EfficientNet */}
        <section className="card">
          <div className="flex items-center gap-2 mb-3">
            <Cpu size={18} className="text-purple-600" />
            <h2 className="font-bold text-navy-800">Why EfficientNet?</h2>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-3">
            EfficientNet (Google, 2019) systematically scales neural network depth, width, 
            and resolution using a compound scaling coefficient. This produces state-of-the-art 
            accuracy with fewer parameters compared to ResNet and VGG architectures — 
            making it ideal for medical image classification tasks with limited data.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { label: 'EfficientNet-B0', desc: 'Baseline — fewer parameters, faster' },
              { label: 'EfficientNet-B3', desc: 'Better accuracy, larger model' },
              { label: 'Transfer Learning', desc: 'Pre-trained on ImageNet' },
              { label: 'Fine-tuning', desc: 'Adapt to retinal domain' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-2 text-xs">
                <ChevronRight size={14} className="text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-navy-700">{item.label}: </span>
                  <span className="text-gray-500">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pipeline diagram */}
        <section className="card">
          <div className="flex items-center gap-2 mb-6">
            <Database size={18} className="text-navy-600" />
            <div>
              <h2 className="font-bold text-navy-800">Model Pipeline</h2>
              <p className="text-xs text-amber-600 mt-0.5">
                ⚠ Proposed architecture — not yet implemented
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            {PIPELINE_STEPS.map((step, i) => (
              <div key={i} className="flex flex-col items-center w-full max-w-sm">
                <div className="w-full flex items-center gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className={`w-10 h-10 rounded-xl ${step.color} flex items-center justify-center flex-shrink-0`}>
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-navy-800">{step.label}</p>
                    <p className="text-xs text-gray-400">{step.desc}</p>
                  </div>
                  <span className="badge-pending text-xs">Proposed</span>
                </div>
                {i < PIPELINE_STEPS.length - 1 && (
                  <div className="flex flex-col items-center my-1">
                    <ArrowDown size={18} className="text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Implementation status */}
        <section className="grid sm:grid-cols-2 gap-4">
          <div className="card border-t-4 border-emerald-500">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 size={18} className="text-emerald-500" />
              <h3 className="font-bold text-navy-800">Completed Features</h3>
            </div>
            <ul className="space-y-2">
              {COMPLETED_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2 text-xs text-gray-600">
                  <CheckCircle2 size={12} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="card border-t-4 border-amber-400">
            <div className="flex items-center gap-2 mb-4">
              <Clock size={18} className="text-amber-500" />
              <h3 className="font-bold text-navy-800">Future Work</h3>
            </div>
            <ul className="space-y-2">
              {FUTURE_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-2 text-xs text-gray-600">
                  <Clock size={12} className="text-amber-400 flex-shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
