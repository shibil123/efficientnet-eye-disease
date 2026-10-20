import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Filter,
  Eye,
  Clock,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Info,
  FileX,
} from 'lucide-react';
import DashboardLayout from '../components/layout/DashboardLayout';
import Disclaimer from '../components/common/Disclaimer';
import { DEMO_SCREENING_RECORDS, formatShortDate } from '../utils/helpers';
import type { ScreeningRecord } from '../types';

const PAGE_SIZE = 5;

export default function HistoryPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ScreeningRecord['status']>('all');
  const [dateFilter, setDateFilter] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return DEMO_SCREENING_RECORDS.filter((r) => {
      const matchSearch =
        !search ||
        r.filename.toLowerCase().includes(search.toLowerCase()) ||
        r.id.toLowerCase().includes(search.toLowerCase());

      const matchStatus =
        statusFilter === 'all' || r.status === statusFilter;

      const matchDate =
        !dateFilter || r.uploadDate.startsWith(dateFilter);

      return matchSearch && matchStatus && matchDate;
    });
  }, [search, statusFilter, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSearch = (v: string) => {
    setSearch(v);
    setPage(1);
  };

  const handleStatusFilter = (v: typeof statusFilter) => {
    setStatusFilter(v);
    setPage(1);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="section-title">Screening History</h1>
          <p className="section-subtitle">
            Search and review all retinal image screening records.
          </p>
        </div>

        <Disclaimer compact />

        {/* Demo notice */}
        <div className="flex items-start gap-2.5 p-4 bg-blue-50 border border-blue-100 rounded-xl">
          <Info size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-700">
            <strong>Demonstration Records:</strong> The records shown below are sample demonstration 
            data to illustrate the screening history interface. Real records will appear after 
            the backend database is integrated.
          </p>
        </div>

        {/* Filters */}
        <div className="card">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                id="history-search-input"
                type="text"
                placeholder="Search by filename or record ID..."
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                className="input-field pl-9"
                aria-label="Search screening history"
              />
            </div>

            {/* Status filter */}
            <div className="relative">
              <Filter
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <select
                id="status-filter"
                value={statusFilter}
                onChange={(e) => handleStatusFilter(e.target.value as typeof statusFilter)}
                className="select-field pl-9 pr-8 w-full sm:w-44"
                aria-label="Filter by status"
              >
                <option value="all">All Status</option>
                <option value="demo">Demo</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="error">Error</option>
              </select>
            </div>

            {/* Date filter */}
            <input
              id="date-filter"
              type="date"
              value={dateFilter}
              onChange={(e) => { setDateFilter(e.target.value); setPage(1); }}
              className="select-field w-full sm:w-44"
              aria-label="Filter by date"
            />
          </div>

          {(search || statusFilter !== 'all' || dateFilter) && (
            <div className="mt-3 flex items-center gap-2">
              <p className="text-xs text-gray-500">
                {filtered.length} result{filtered.length !== 1 ? 's' : ''} found
              </p>
              <button
                id="clear-filters-btn"
                onClick={() => { setSearch(''); setStatusFilter('all'); setDateFilter(''); setPage(1); }}
                className="text-xs text-teal-600 hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Table */}
        <div className="card overflow-hidden p-0">
          {paginated.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <FileX size={40} className="text-gray-200 mb-3" />
              <p className="text-gray-400 font-medium">No records found</p>
              <p className="text-xs text-gray-300 mt-1">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th className="pl-6 rounded-tl-2xl">Record ID</th>
                    <th>Filename</th>
                    <th>Upload Date</th>
                    <th>Status</th>
                    <th className="pr-6 rounded-tr-2xl text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((r) => (
                    <tr key={r.id} className="group">
                      <td className="pl-6">
                        <span className="font-mono text-xs text-teal-700 bg-teal-50 px-2 py-1 rounded-md">
                          {r.id}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-navy-50 flex items-center justify-center flex-shrink-0">
                            <Eye size={14} className="text-navy-400" />
                          </div>
                          <span className="text-sm font-medium text-navy-800 max-w-[200px] truncate">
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
                        {r.status === 'demo' && <span className="badge-demo">Demo</span>}
                        {r.status === 'pending' && <span className="badge-pending">Pending</span>}
                        {r.status === 'completed' && <span className="badge-completed">Completed</span>}
                        {r.status === 'error' && <span className="badge-error">Error</span>}
                      </td>
                      <td className="pr-6 text-center">
                        <button
                          id={`view-record-${r.id}`}
                          onClick={() => navigate('/results')}
                          className="text-xs font-semibold text-teal-600 hover:text-teal-700 hover:underline transition-colors"
                          aria-label={`View details for ${r.id}`}
                        >
                          View Details →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2">
            <button
              id="prev-page-btn"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                id={`page-btn-${p}`}
                onClick={() => setPage(p)}
                className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${
                  p === page
                    ? 'bg-teal-600 text-white'
                    : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              id="next-page-btn"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* Demo note */}
        <div className="flex items-center gap-2 text-xs text-amber-600">
          <AlertTriangle size={12} />
          <span>
            All records marked "Demo" are sample demonstration data and do not represent
            actual clinical screening results.
          </span>
        </div>
      </div>
    </DashboardLayout>
  );
}
