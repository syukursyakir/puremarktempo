import { useContext, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Heart, MoreVertical, Search, PieChart, CheckCircle, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import VerdictBadge from '@/components/shared/VerdictBadge';
import { mockScanHistory } from '@/data/mockData';
import { format } from 'date-fns';
import { FavoritesContext } from '@/App';
import { cn } from '@/lib/utils';

type FilterType = 'all' | 'compliant' | 'conditional' | 'noncompliant' | 'favorites';

const filterOptions: { id: FilterType; label: string; icon?: React.ElementType }[] = [
  { id: 'all', label: 'All' },
  { id: 'compliant', label: 'Compliant', icon: CheckCircle },
  { id: 'conditional', label: 'Conditionally', icon: AlertCircle },
  { id: 'noncompliant', label: 'Not Compliant' },
  { id: 'favorites', label: '♥' },
];

export default function HistoryScreen() {
  const { favorites, toggleFavorite, deletedScans, deleteScan } = useContext(FavoritesContext);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allVisibleScans = mockScanHistory.filter(scan => !deletedScans.has(scan.id));

  // Compute lifetime stats
  const lifetimeStats = useMemo(() => {
    const total = allVisibleScans.length;
    const compliant = allVisibleScans.filter(s => s.verdict === 'compliant').length;
    const notCompliant = allVisibleScans.filter(s => s.verdict === 'noncompliant').length;
    
    return {
      total,
      compliantPercent: total > 0 ? Math.round((compliant / total) * 100) : 0,
      notCompliantPercent: total > 0 ? Math.round((notCompliant / total) * 100) : 0,
    };
  }, [allVisibleScans]);

  // Filter scans based on active filter and search query
  const filteredScans = useMemo(() => {
    let scans = allVisibleScans;

    // Apply filter
    if (activeFilter === 'compliant') {
      scans = scans.filter(s => s.verdict === 'compliant');
    } else if (activeFilter === 'conditional') {
      scans = scans.filter(s => s.verdict === 'conditional');
    } else if (activeFilter === 'noncompliant') {
      scans = scans.filter(s => s.verdict === 'noncompliant');
    } else if (activeFilter === 'favorites') {
      scans = scans.filter(s => favorites.has(s.id));
    }

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      scans = scans.filter(s => 
        s.productName.toLowerCase().includes(query) ||
        s.ingredients.some(i => i.name.toLowerCase().includes(query))
      );
    }

    return scans;
  }, [allVisibleScans, activeFilter, searchQuery, favorites]);

  return (
    <div className="min-h-screen pb-24 px-6 pt-8">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <header className="space-y-2">
          <h1 className="font-fraunces font-bold text-4xl text-charcoal">
            Scan History
          </h1>
          <p className="text-lg text-[#6B6560] font-manrope">
            View your past ingredient scans
          </p>
        </header>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8B8680]" />
          <Input
            placeholder="Search scans..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 rounded-xl border-[#E5E3DF] bg-white focus:border-compliant"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.id;
            const Icon = option.icon;
            
            return (
              <button
                key={option.id}
                onClick={() => setActiveFilter(option.id)}
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-manrope font-medium whitespace-nowrap transition-all duration-200",
                  isActive
                    ? "bg-compliant text-white"
                    : "bg-white border border-[#E5E3DF] text-[#6B6560] hover:border-compliant hover:text-compliant"
                )}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Lifetime Summary Card */}
        <Card className="p-5 border border-[#E5E3DF] rounded-2xl bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-manrope font-semibold text-charcoal text-lg">
              Lifetime Summary
            </h3>
            <PieChart className="w-5 h-5 text-compliant" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-3xl font-fraunces font-bold text-compliant">
                {lifetimeStats.total}
              </p>
              <p className="text-xs text-[#8B8680] mt-1">Total Scans</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-fraunces font-bold text-compliant">
                {lifetimeStats.compliantPercent}%
              </p>
              <p className="text-xs text-[#8B8680] mt-1">Compliant</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-fraunces font-bold text-noncompliant">
                {lifetimeStats.notCompliantPercent}%
              </p>
              <p className="text-xs text-[#8B8680] mt-1">Not Compliant</p>
            </div>
          </div>
        </Card>

        {/* History List */}
        <section className="space-y-4">
          {filteredScans.map((scan, index) => (
            <Card 
              key={scan.id}
              className="p-5 border border-[#E5E3DF] rounded-2xl bg-white hover:shadow-lg transition-all duration-200 hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4"
              style={{
                animationDelay: `${index * 80}ms`,
                animationFillMode: 'backwards'
              }}
            >
              <div className="flex items-center gap-4">
                {/* Product Image */}
                <Link to={`/results/${scan.id}`} className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#F5F3EF]">
                    <img
                      src={scan.imageUrl}
                      alt={scan.productName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>

                {/* Product Info */}
                <Link to={`/results/${scan.id}`} className="flex-1 min-w-0">
                  <h3 className="font-manrope font-semibold text-charcoal text-lg mb-1">
                    {scan.productName}
                  </h3>
                  <p className="text-sm text-[#8B8680]">
                    {format(new Date(scan.date), 'MMM d, yyyy • h:mm a')}
                  </p>
                  <p className="text-xs text-[#A8A39E] mt-1">
                    {scan.ingredients.length} ingredients analyzed
                  </p>
                </Link>

                {/* Verdict Badge */}
                <div className="flex-shrink-0">
                  <VerdictBadge verdict={scan.verdict} size="sm" />
                </div>

                {/* Action Buttons */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    toggleFavorite(scan.id);
                  }}
                  className="p-2 rounded-full hover:bg-[#F5F3EF] transition-colors flex-shrink-0"
                >
                  <Heart
                    className={cn(
                      "w-6 h-6 transition-all duration-200",
                      favorites.has(scan.id)
                        ? "fill-caution text-caution"
                        : "text-[#C5C2BB] hover:text-caution"
                    )}
                  />
                </button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      onClick={(e) => e.preventDefault()}
                      className="p-2 rounded-full hover:bg-[#F5F3EF] transition-colors flex-shrink-0"
                    >
                      <MoreVertical className="w-5 h-5 text-[#8B8680]" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-40">
                    <DropdownMenuItem
                      onClick={(e) => {
                        e.preventDefault();
                        setDeleteConfirmId(scan.id);
                      }}
                      className="text-noncompliant focus:text-noncompliant cursor-pointer"
                    >
                      Delete Scan
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </Card>
          ))}
        </section>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteConfirmId !== null} onOpenChange={(open) => !open && setDeleteConfirmId(null)}>
          <AlertDialogContent className="bg-white rounded-2xl border border-[#E5E3DF]">
            <AlertDialogHeader>
              <AlertDialogTitle className="font-fraunces text-2xl text-charcoal">
                Delete this scan?
              </AlertDialogTitle>
              <AlertDialogDescription className="text-[#6B6560]">
                This action cannot be undone. The scan will be permanently removed from your history.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="rounded-xl border-[#E5E3DF] text-charcoal hover:bg-[#F5F3EF]">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  if (deleteConfirmId) {
                    deleteScan(deleteConfirmId);
                    setDeleteConfirmId(null);
                  }
                }}
                className="rounded-xl bg-noncompliant hover:bg-noncompliant/90 text-white"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Empty State */}
        {filteredScans.length === 0 && (
          <Card className="p-12 border border-[#E5E3DF] rounded-2xl bg-white text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F5F3EF] flex items-center justify-center mx-auto">
                <svg
                  className="w-8 h-8 text-[#8B8680]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-manrope font-semibold text-charcoal text-lg mb-2">
                  {activeFilter === 'all' && !searchQuery ? 'No Scans Yet' : 'No Results Found'}
                </h3>
                <p className="text-sm text-[#8B8680]">
                  {activeFilter === 'all' && !searchQuery 
                    ? 'Start scanning ingredient lists to see your history here'
                    : 'Try adjusting your filter or search term'}
                </p>
              </div>
              <Link
                to="/scan"
                className="inline-block mt-4 px-6 py-3 bg-compliant text-white font-manrope font-semibold rounded-xl hover:bg-compliant/90 transition-colors"
              >
                Scan Your First Product
              </Link>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
