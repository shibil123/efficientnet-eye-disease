import { Clock, Eye, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DEMO_SCREENING_RECORDS } from '../../utils/helpers';
import { formatShortDate } from '../../utils/helpers';

export default function RecentTable() {
  const navigate = useNavigate();
  const records = DEMO_SCREENING_RECORDS.slice(0, 4);

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-navy-800">
            Recent Screenings
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Latest uploaded records
          </p>
        </div>
        <div className="flex items-center gap-1.5 badge-demo">
          <Info size={11} />
          <span>Demo Records</span>
        </div>
      </div>

      <div className="overflow-x-auto -mx-6 px-6">
        <table className="data-table">
          <thead>
            <tr>
              <th className="rounded-l-lg">Record ID</th>
              <th>Filename</th>
              <th>Upload Date</th>
              <th>Status</th>
              <th className="rounded-r-lg">Action</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id} className="group">
                <td>
                  <span className="font-mono text-xs text-teal-700 bg-teal-50 px-2 py-1 rounded-md">
                    {r.id}
                  </span>
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-navy-50 flex items-center justify-center flex-shrink-0">
                      <Eye size={12} className="text-navy-400" />
                    </div>
                    <span className="text-sm font-medium text-navy-800 truncate max-w-[160px]">
                      {r.filename}
                    </span>
                  </div>
                </td>
                <td>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Clock size={12} />
                    {formatShortDate(r.uploadDate)}
                  </div>
                </td>
                <td>
                  <span className="badge-demo">Demo</span>
                </td>
                <td>
                  <button
                    onClick={() => navigate('/history')}
                    className="text-xs text-teal-600 hover:text-teal-700 font-semibold hover:underline transition-colors"
                  >
                    View →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <button
          id="view-all-history-btn"
          onClick={() => navigate('/history')}
          className="btn-ghost w-full justify-center text-sm text-teal-600 hover:text-teal-700"
        >
          View All Records
        </button>
      </div>
    </div>
  );
}
