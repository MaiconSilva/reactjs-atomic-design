import { Users, UserPlus, TrendingUp, LayoutDashboard, DollarSign, ArrowUpRight, Plus } from 'lucide-react';
import { PageHeader } from '../components/organisms';

// Skeleton placeholder for stat cards
const StatCardSkeleton = () => (
  <div className="h-8 sm:h-10 w-20 sm:w-24 bg-brand-slate/50 rounded-lg animate-pulse" />
);

// Skeleton placeholder for list items
const ListItemSkeleton = () => (
  <div className="flex items-center gap-3 p-3">
    <div className="w-10 h-10 rounded-full bg-brand-slate/50 animate-pulse flex-shrink-0" />
    <div className="flex-1 space-y-2 min-w-0">
      <div className="h-4 w-32 bg-brand-slate/50 rounded animate-pulse" />
      <div className="h-3 w-48 bg-brand-slate/40 rounded animate-pulse hidden sm:block" />
    </div>
    <div className="h-4 w-16 bg-brand-slate/50 rounded animate-pulse flex-shrink-0" />
  </div>
);

// Empty state component
const EmptyState = ({ icon: IconComponent, title, description }: { icon: React.ElementType; title: string; description: string }) => (
  <div className="flex flex-col items-center justify-center py-8 sm:py-12 text-center px-4">
    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-brand-slate/50 flex items-center justify-center mb-4">
      <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-brand-steel" />
    </div>
    <h3 className="text-sm font-medium text-text-primary mb-1">{title}</h3>
    <p className="text-xs text-text-muted max-w-[200px]">{description}</p>
  </div>
);

export function Dashboard() {
  return (
    <div className="space-y-4 sm:space-y-6 animate-slide-up w-full">
      <PageHeader
        title="Dashboard"
        subtitle="System overview"
        icon={LayoutDashboard}
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Clients Card */}
        <div className="bg-brand-white rounded-2xl p-4 sm:p-5 border border-brand-slate/50 shadow-sm shadow-brand-dark/10 hover:shadow-md hover:shadow-brand-dark/20 transition-all duration-200 group">
          <div className="flex items-start justify-between mb-3 sm:mb-4">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-brand-slate to-brand-steel flex items-center justify-center flex-shrink-0">
              <Users className="w-4 h-4 sm:w-5 sm:h-5 text-brand-white" />
            </div>
            <button className="p-1.5 text-text-muted hover:text-text-primary hover:bg-brand-slate/30 rounded-lg transition-all duration-150 opacity-0 group-hover:opacity-100 hidden sm:block">
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs sm:text-sm text-text-muted mb-1">Total Customers</p>
          <StatCardSkeleton />
        </div>

        {/* Active Clients Card */}
        <div className="bg-brand-white rounded-2xl p-4 sm:p-5 border border-brand-slate/50 shadow-sm shadow-brand-dark/10 hover:shadow-md hover:shadow-brand-dark/20 transition-all duration-200 group">
          <div className="flex items-start justify-between mb-3 sm:mb-4">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-brand-steel to-brand-dark flex items-center justify-center flex-shrink-0">
              <UserPlus className="w-4 h-4 sm:w-5 sm:h-5 text-brand-white" />
            </div>
            <button className="p-1.5 text-text-muted hover:text-text-primary hover:bg-brand-slate/30 rounded-lg transition-all duration-150 opacity-0 group-hover:opacity-100 hidden sm:block">
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs sm:text-sm text-text-muted mb-1">Active Customers</p>
          <StatCardSkeleton />
        </div>

        {/* Revenue Card */}
        <div className="bg-brand-white rounded-2xl p-4 sm:p-5 border border-brand-slate/50 shadow-sm shadow-brand-dark/10 hover:shadow-md hover:shadow-brand-dark/20 transition-all duration-200 group">
          <div className="flex items-start justify-between mb-3 sm:mb-4">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-brand-sky to-brand-slate flex items-center justify-center flex-shrink-0">
              <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-brand-dark" />
            </div>
            <button className="p-1.5 text-text-muted hover:text-text-primary hover:bg-brand-slate/30 rounded-lg transition-all duration-150 opacity-0 group-hover:opacity-100 hidden sm:block">
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs sm:text-sm text-text-muted mb-1">Total Revenue</p>
          <StatCardSkeleton />
        </div>

        {/* Average Ticket Card */}
        <div className="bg-brand-white rounded-2xl p-4 sm:p-5 border border-brand-slate/50 shadow-sm shadow-brand-dark/10 hover:shadow-md hover:shadow-brand-dark/20 transition-all duration-200 group">
          <div className="flex items-start justify-between mb-3 sm:mb-4">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-brand-dark to-brand-darker flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-brand-white" />
            </div>
            <button className="p-1.5 text-text-muted hover:text-text-primary hover:bg-brand-slate/30 rounded-lg transition-all duration-150 opacity-0 group-hover:opacity-100 hidden sm:block">
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs sm:text-sm text-text-muted mb-1">Average Ticket</p>
          <StatCardSkeleton />
        </div>
      </div>

      {/* Lists Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Recent Clients */}
        <div className="bg-brand-white rounded-2xl border border-brand-slate/50 shadow-sm shadow-brand-dark/10 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-brand-slate/50 flex items-center justify-between">
            <h2 className="font-display text-sm sm:text-base font-semibold text-text-primary flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-brand-slate/50 flex items-center justify-center flex-shrink-0">
                <UserPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-steel" />
              </div>
              <span className="truncate">Recent Customers</span>
            </h2>
            <button className="p-2 text-text-muted hover:text-text-primary hover:bg-brand-slate/30 rounded-lg transition-all duration-150 flex-shrink-0">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="p-2 space-y-1">
            <ListItemSkeleton />
            <ListItemSkeleton />
            <ListItemSkeleton />
          </div>
          <div className="p-4 border-t border-brand-slate/50">
            <EmptyState
              icon={UserPlus}
              title="No recent customers"
              description="Recently added customers will appear here"
            />
          </div>
        </div>

        {/* Top Clients */}
        <div className="bg-brand-white rounded-2xl border border-brand-slate/50 shadow-sm shadow-brand-dark/10 overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-brand-slate/50 flex items-center justify-between">
            <h2 className="font-display text-sm sm:text-base font-semibold text-text-primary flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-brand-sky/50 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-dark" />
              </div>
              <span className="truncate">Top Customers</span>
            </h2>
            <button className="p-2 text-text-muted hover:text-text-primary hover:bg-brand-slate/30 rounded-lg transition-all duration-150 flex-shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="p-2 space-y-1">
            <ListItemSkeleton />
            <ListItemSkeleton />
            <ListItemSkeleton />
          </div>
          <div className="p-4 border-t border-brand-slate/50">
            <EmptyState
              icon={TrendingUp}
              title="No data available"
              description="Highest value customers will appear here"
            />
          </div>
        </div>
      </div>

      {/* Status Distribution */}
      <div className="bg-brand-white rounded-2xl border border-brand-slate/50 shadow-sm shadow-brand-dark/10 p-4 sm:p-5">
          <h2 className="font-display text-sm sm:text-base font-semibold text-text-primary mb-4 sm:mb-6">
          Status Distribution
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-muted">Active</span>
              <div className="h-4 w-12 bg-brand-slate/50 rounded animate-pulse" />
            </div>
            <div className="h-3 bg-brand-slate/30 rounded-full overflow-hidden">
              <div className="h-full w-0 bg-gradient-to-r from-brand-slate to-brand-steel rounded-full" />
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-muted">Inactive</span>
              <div className="h-4 w-12 bg-brand-slate/50 rounded animate-pulse" />
            </div>
            <div className="h-3 bg-brand-slate/30 rounded-full overflow-hidden">
              <div className="w-0 h-full bg-brand-steel rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
