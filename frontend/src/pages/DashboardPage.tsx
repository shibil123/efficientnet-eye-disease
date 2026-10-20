import { useNavigate } from 'react-router-dom';
import {
  Images,
  Hourglass,
  CheckCircle2,
  Upload,
  TrendingUp,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import StatsCard from '../components/dashboard/StatsCard';
import DiseaseChart from '../components/dashboard/DiseaseChart';
import ActivityChart from '../components/dashboard/ActivityChart';
import RecentTable from '../components/dashboard/RecentTable';
import Disclaimer from '../components/common/Disclaimer';

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">
              Welcome to RetinaAI 👋
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Monitor screening activity and manage retinal image analysis
            </p>
          </div>
          <button
            id="dashboard-upload-btn"
            onClick={() => navigate('/upload')}
            className="btn-primary whitespace-nowrap"
          >
            <Upload size={18} />
            Upload Image
          </button>
        </div>

        {/* Disclaimer */}
        <Disclaimer compact />

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatsCard
            title="Total Images Uploaded"
            value={5}
            icon={<Images size={24} className="text-teal-600" />}
            iconBg="bg-teal-50"
            subtitle="Demo records shown"
            trend={{ value: 12, label: 'vs last month' }}
          />
          <StatsCard
            title="Awaiting Analysis"
            value={5}
            icon={<Hourglass size={24} className="text-amber-600" />}
            iconBg="bg-amber-50"
            subtitle="Model integration pending"
          />
          <StatsCard
            title="Completed Analyses"
            value={0}
            icon={<CheckCircle2 size={24} className="text-emerald-600" />}
            iconBg="bg-emerald-50"
            subtitle="EfficientNet training required"
          />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <DiseaseChart />
          <ActivityChart />
        </div>

        {/* Recent screenings */}
        <RecentTable />

        {/* Quick actions */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div
            className="card-hover p-5 cursor-pointer"
            onClick={() => navigate('/upload')}
            id="quick-upload-card"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center">
                <Upload size={22} className="text-teal-600" />
              </div>
              <div>
                <p className="font-semibold text-navy-800">Upload Retinal Image</p>
                <p className="text-xs text-gray-400">JPG, PNG — Max 10 MB</p>
              </div>
            </div>
          </div>
          <div
            className="card-hover p-5 cursor-pointer"
            onClick={() => navigate('/history')}
            id="quick-history-card"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <TrendingUp size={22} className="text-blue-600" />
              </div>
              <div>
                <p className="font-semibold text-navy-800">View Screening History</p>
                <p className="text-xs text-gray-400">Search and filter records</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
