import { ScanLine, History, TrendingUp, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { mockScanHistory } from '@/data/mockData';

export default function Dashboard() {
  const totalScans = mockScanHistory.length;
  const lastScan = mockScanHistory[0];

  return (
    <div className="min-h-screen pb-24 px-6 pt-8">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <header className="space-y-2">
          <h1 className="font-fraunces font-bold text-5xl text-charcoal leading-tight">
            Welcome to<br />PureMark
          </h1>
          <p className="text-lg text-[#6B6560] font-manrope">
            Verify ingredients with confidence
          </p>
        </header>

        {/* Quick Actions */}
        <section className="space-y-4">
          <h2 className="font-fraunces font-bold text-2xl text-charcoal">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/scan">
              <Card className="p-6 border border-[#E5E3DF] rounded-2xl hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer bg-white">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-compliant/10 flex items-center justify-center">
                    <ScanLine className="w-7 h-7 text-compliant" />
                  </div>
                  <div>
                    <h3 className="font-manrope font-semibold text-charcoal">
                      Scan Ingredients
                    </h3>
                    <p className="text-sm text-[#8B8680] mt-1">
                      Upload product label
                    </p>
                  </div>
                </div>
              </Card>
            </Link>

            <Link to="/history">
              <Card className="p-6 border border-[#E5E3DF] rounded-2xl hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer bg-white">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-conditional/10 flex items-center justify-center">
                    <History className="w-7 h-7 text-conditional" />
                  </div>
                  <div>
                    <h3 className="font-manrope font-semibold text-charcoal">
                      View History
                    </h3>
                    <p className="text-sm text-[#8B8680] mt-1">
                      Past scan results
                    </p>
                  </div>
                </div>
              </Card>
            </Link>
          </div>
        </section>

        {/* Summary Stats */}
        <section className="space-y-4">
          <h2 className="font-fraunces font-bold text-2xl text-charcoal">
            Your Activity
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 border border-[#E5E3DF] rounded-2xl bg-white shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-compliant/10 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 text-compliant" />
                </div>
                <div>
                  <p className="text-sm text-[#8B8680] font-manrope">
                    Total Scans
                  </p>
                  <p className="text-3xl font-fraunces font-bold text-charcoal mt-1">
                    {totalScans}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border border-[#E5E3DF] rounded-2xl bg-white shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-conditional/10 flex items-center justify-center flex-shrink-0">
                  <History className="w-5 h-5 text-conditional" />
                </div>
                <div>
                  <p className="text-sm text-[#8B8680] font-manrope">
                    Last Scan
                  </p>
                  <p className="text-lg font-manrope font-semibold text-charcoal mt-1 leading-tight">
                    {lastScan.productName}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Disclaimer */}
        <Card className="p-6 border border-[#E5E3DF] rounded-2xl bg-[#FBF9F6] shadow-sm">
          <div className="flex gap-4">
            <Info className="w-5 h-5 text-conditional flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h3 className="font-manrope font-semibold text-charcoal">
                Important Information
              </h3>
              <p className="text-sm text-[#6B6560] leading-relaxed">
                Results are provided by backend analysis and are for informational purposes only. 
                Always verify ingredients with manufacturers when in doubt about dietary compliance.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
