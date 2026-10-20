import { AlertTriangle } from 'lucide-react';

interface DisclaimerProps {
  compact?: boolean;
}

export default function Disclaimer({ compact = false }: DisclaimerProps) {
  if (compact) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-700">
        <AlertTriangle size={12} className="flex-shrink-0" />
        <span>Research prototype — not for clinical use.</span>
      </div>
    );
  }

  return (
    <div className="disclaimer-banner">
      <AlertTriangle size={18} className="flex-shrink-0 mt-0.5" />
      <div>
        <p className="font-semibold mb-0.5">Medical Disclaimer</p>
        <p className="leading-relaxed">
          This application is a research prototype and is{' '}
          <strong>not intended to replace professional ophthalmological diagnosis</strong>. 
          All results and predictions, when available, are for research and educational 
          purposes only. Always consult a qualified ophthalmologist for medical advice.
        </p>
      </div>
    </div>
  );
}
