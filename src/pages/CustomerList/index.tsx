import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Filter,
  Plus,
  Edit3,
  Trash2,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Users,
  Search,
  ArrowUpRight,
  UserPlus,
  Building2,
  DollarSign,
  Phone,
  MapPin,
  FileText,
} from 'lucide-react';
import { PageHeader } from '../../components/organisms';
import {
  IconButton,
  Button,
  Checkbox,
  Badge,
} from '../../components/atoms';

// Skeleton placeholder for stat cards
const StatCardSkeleton = () => (
  <div className="h-8 w-20 bg-brand-slate/50 rounded-lg animate-pulse" />
);

// Skeleton for table rows
const TableRowSkeleton = () => (
  <tr className="border-b border-brand-slate/30">
    <td className="px-4 py-4">
      <div className="w-5 h-5 bg-brand-slate/50 rounded animate-pulse" />
    </td>
    <td className="px-4 py-4">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-brand-slate/50 animate-pulse" />
        <div className="space-y-2">
          <div className="h-4 w-32 bg-brand-slate/50 rounded animate-pulse" />
          <div className="h-3 w-20 bg-brand-slate/40 rounded animate-pulse" />
        </div>
      </div>
    </td>
    <td className="px-4 py-4"><div className="h-4 w-28 bg-brand-slate/50 rounded animate-pulse" /></td>
    <td className="px-4 py-4">
      <div className="space-y-2">
        <div className="h-4 w-36 bg-brand-slate/50 rounded animate-pulse" />
        <div className="h-3 w-24 bg-brand-slate/40 rounded animate-pulse" />
      </div>
    </td>
    <td className="px-4 py-4"><div className="h-4 w-24 bg-brand-slate/50 rounded animate-pulse" /></td>
    <td className="px-4 py-4 text-center"><div className="h-6 w-16 bg-brand-slate/50 rounded-full animate-pulse mx-auto" /></td>
    <td className="px-4 py-4 text-center"><div className="h-6 w-14 bg-brand-slate/50 rounded-full animate-pulse mx-auto" /></td>
    <td className="px-4 py-4 text-right"><div className="h-4 w-20 bg-brand-slate/50 rounded animate-pulse ml-auto" /></td>
    <td className="px-4 py-4">
      <div className="flex items-center justify-end gap-1">
        <div className="w-8 h-8 bg-brand-slate/50 rounded-lg animate-pulse" />
        <div className="w-8 h-8 bg-brand-slate/50 rounded-lg animate-pulse" />
        <div className="w-8 h-8 bg-brand-slate/50 rounded-lg animate-pulse" />
      </div>
    </td>
  </tr>
);

// Mobile card skeleton
const MobileCardSkeleton = () => (
  <div className="bg-brand-white rounded-xl p-4 border border-brand-slate/50 space-y-3">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-brand-slate/50 animate-pulse" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-32 bg-brand-slate/50 rounded animate-pulse" />
        <div className="h-3 w-20 bg-brand-slate/40 rounded animate-pulse" />
      </div>
    </div>
    <div className="flex justify-between">
      <div className="h-3 w-24 bg-brand-slate/40 rounded animate-pulse" />
      <div className="h-3 w-16 bg-brand-slate/40 rounded animate-pulse" />
    </div>
  </div>
);

// Stat card component
const StatCard = ({ icon: IconComponent, iconGradient, label }: { icon: React.ElementType; iconGradient: string; label: string }) => (
  <div className="bg-brand-white rounded-2xl p-4 sm:p-5 border border-brand-slate/50 shadow-sm shadow-brand-dark/10 hover:shadow-md hover:shadow-brand-dark/20 transition-all duration-200 group">
    <div className="flex items-start justify-between mb-4">
      <div className={`w-10 h-10 rounded-xl ${iconGradient} flex items-center justify-center flex-shrink-0`}>
        <IconComponent className="w-5 h-5 text-brand-white" />
      </div>
      <button className="p-1.5 text-text-muted hover:text-text-primary hover:bg-brand-slate/30 rounded-lg transition-all duration-150 opacity-0 group-hover:opacity-100 hidden sm:block">
        <ArrowUpRight className="w-4 h-4" />
      </button>
    </div>
    <p className="text-sm text-text-muted mb-1">{label}</p>
    <StatCardSkeleton />
  </div>
);

// Mobile Customer Card
const CustomerCard = () => (
  <div className="bg-brand-white rounded-xl p-4 border border-brand-slate/50 shadow-sm">
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-slate to-brand-steel flex items-center justify-center flex-shrink-0">
        <Users className="w-5 h-5 text-brand-white" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-semibold text-text-primary text-sm truncate">Customer Name</h4>
            <p className="text-xs text-text-muted">customer@email.com</p>
          </div>
          <div className="flex gap-1 flex-shrink-0">
            <button className="p-1.5 text-text-secondary hover:text-text-primary hover:bg-brand-slate/20 rounded-lg transition-all">
              <Edit3 className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-text-secondary hover:text-status-danger hover:bg-status-danger/10 rounded-lg transition-all">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <FileText className="w-3.5 h-3.5" />
            <span>000.000.000-00</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <Phone className="w-3.5 h-3.5" />
            <span>(00) 00000-0000</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-text-secondary">
            <MapPin className="w-3.5 h-3.5" />
            <span className="truncate">City, State</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <Badge variant="success" size="sm">Active</Badge>
          <span className="text-sm font-semibold text-text-primary">$ 0,00</span>
        </div>
      </div>
    </div>
  </div>
);

export default function CustomerList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const handleAddNew = useCallback(() => {
    navigate('/clientes/novo');
  }, [navigate]);

  const toggleSelectAll = useCallback(() => {
    // Placeholder for select all functionality
  }, []);

  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader
        title="Customers"
        subtitle="Manage registered customers"
        icon={Users}
        actions={
          <Button
            onClick={handleAddNew}
            className="flex items-center gap-2 bg-gradient-to-r from-brand-sky to-brand-slate text-white hover:opacity-90 transition-opacity text-sm sm:text-base"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Customer</span>
            <span className="sm:hidden">New</span>
          </Button>
        }
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          icon={Users}
          iconGradient="bg-gradient-to-br from-brand-slate to-brand-steel"
          label="Total Customers"
        />
        <StatCard
          icon={UserPlus}
          iconGradient="bg-gradient-to-br from-brand-steel to-brand-dark"
          label="Active Customers"
        />
        <StatCard
          icon={Building2}
          iconGradient="bg-gradient-to-br from-brand-sky to-brand-slate"
          label="Business Entities"
        />
        <StatCard
          icon={DollarSign}
          iconGradient="bg-gradient-to-br from-brand-dark to-brand-darker"
          label="Total Revenue"
        />
      </div>

      {/* Search Bar */}
      <div className="bg-brand-white rounded-2xl border border-brand-slate/50 shadow-sm shadow-brand-dark/10 p-3 sm:p-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
            <input
            type="text"
            placeholder="Search by name, email or document..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-10 sm:h-11 pl-10 pr-4 bg-white border border-brand-slate rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-slate/50 focus:border-brand-slate transition-all duration-150 text-sm sm:text-base"
            />
          </div>
          <Button
            variant="ghost"
            className="flex items-center justify-center gap-2 text-text-secondary hover:text-text-primary hover:bg-brand-slate/30"
          >
            <Filter className="w-4 h-4" />
            <span className="text-sm sm:text-base">Filters</span>
          </Button>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block bg-brand-white rounded-2xl border border-brand-slate/50 shadow-sm shadow-brand-dark/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-brand-slate/30 border-b border-brand-slate/50">
                <th className="px-4 py-4 w-10">
                  <Checkbox
                    checked={false}
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-4 py-4 text-left">
                  <button className="flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors">
                    Customer
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="px-4 py-4 text-left">
                  <span className="text-xs font-semibold text-text-secondary">Document</span>
                </th>
                <th className="px-4 py-4 text-left">
                  <span className="text-xs font-semibold text-text-secondary">Contact</span>
                </th>
                <th className="px-4 py-4 text-left">
                  <button className="flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors">
                    Location
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="px-4 py-4 text-center">
                  <span className="text-xs font-semibold text-text-secondary">Classification</span>
                </th>
                <th className="px-4 py-4 text-center">
                  <span className="text-xs font-semibold text-text-secondary">Status</span>
                </th>
                <th className="px-4 py-4 text-right">
                  <button className="flex items-center gap-1.5 ml-auto text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors">
                    Total Value
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="px-4 py-4 w-20"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-slate/30">
              {/* Skeleton rows */}
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
              <TableRowSkeleton />
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-4 border-t border-brand-slate/50 flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-white/50">
          <p className="text-sm text-text-muted text-center sm:text-left">
            Showing <span className="font-medium text-text-primary">0</span> of <span className="font-medium text-text-primary">0</span> results
          </p>
          <div className="flex items-center gap-2">
            <IconButton
              icon={ChevronLeft}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              title="Previous page"
            />
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  disabled
                  className="w-8 h-8 rounded-lg text-sm font-medium text-text-muted hover:bg-brand-slate/30 transition-all duration-150 disabled:opacity-50"
                >
                  {page}
                </button>
              ))}
            </div>
            <IconButton
              icon={ChevronRight}
              onClick={() => setCurrentPage((p) => p + 1)}
              disabled
              title="Next page"
            />
          </div>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-3">
        <MobileCardSkeleton />
        <MobileCardSkeleton />
        <MobileCardSkeleton />
        
        {/* Example customer cards */}
        <CustomerCard />
        <CustomerCard />
      </div>

      {/* Mobile Pagination */}
      <div className="lg:hidden flex items-center justify-between px-2">
        <p className="text-xs sm:text-sm text-text-muted">
          Showing <span className="font-medium text-text-primary">0</span> of <span className="font-medium text-text-primary">0</span> results
        </p>
        <div className="flex items-center gap-1">
          <IconButton
            icon={ChevronLeft}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            title="Previous"
          />
          <span className="text-sm font-medium text-text-primary px-2">
            {currentPage}
          </span>
          <IconButton
            icon={ChevronRight}
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled
            title="Next"
          />
        </div>
      </div>
    </div>
  );
}
