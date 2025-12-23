import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import VerdictBadge from '@/components/shared/VerdictBadge';
import { mockScanHistory } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { VerdictType } from '@/types';

const statusColors: Record<VerdictType, string> = {
  compliant: 'bg-compliant/10 text-compliant border-compliant/20',
  conditional: 'bg-conditional/10 text-conditional border-conditional/20',
  noncompliant: 'bg-noncompliant/10 text-noncompliant border-noncompliant/20'
};

export default function ResultsScreen() {
  const { id } = useParams();
  const [expandedIngredients, setExpandedIngredients] = useState<Set<string>>(new Set());
  
  const scanResult = mockScanHistory.find(scan => scan.id === id);

  if (!scanResult) {
    return (
      <div className="min-h-screen pb-24 px-6 pt-8 flex items-center justify-center">
        <p className="text-lg text-[#8B8680]">Scan result not found</p>
      </div>
    );
  }

  const toggleIngredient = (ingredientId: string) => {
    setExpandedIngredients(prev => {
      const newSet = new Set(prev);
      if (newSet.has(ingredientId)) {
        newSet.delete(ingredientId);
      } else {
        newSet.add(ingredientId);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen pb-24 px-6 pt-8">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <header className="space-y-2">
          <h1 className="font-fraunces font-bold text-4xl text-charcoal">
            Scan Results
          </h1>
          <p className="text-lg text-[#6B6560] font-manrope">
            {scanResult.productName}
          </p>
        </header>

        {/* Verdict Badge */}
        <div className="flex justify-center py-4">
          <VerdictBadge verdict={scanResult.verdict} size="lg" animate />
        </div>

        {/* Ingredients List */}
        <section className="space-y-4">
          <h2 className="font-fraunces font-bold text-2xl text-charcoal">
            Ingredient Analysis
          </h2>
          
          <div className="space-y-3">
            {scanResult.ingredients.map((ingredient, index) => {
              const isExpanded = expandedIngredients.has(ingredient.id);
              const isEven = index % 2 === 0;
              
              return (
                <Card
                  key={ingredient.id}
                  className={cn(
                    "border border-[#E5E3DF] rounded-xl overflow-hidden transition-all duration-200",
                    isEven ? "bg-white" : "bg-[#FDFCFB]",
                    "animate-in fade-in slide-in-from-bottom-4"
                  )}
                  style={{
                    animationDelay: `${index * 80}ms`,
                    animationFillMode: 'backwards'
                  }}
                >
                  <button
                    onClick={() => toggleIngredient(ingredient.id)}
                    className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-[#F5F3EF]/50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="font-manrope font-medium text-charcoal text-base">
                        {ingredient.name}
                      </h3>
                    </div>
                    
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <Badge
                        className={cn(
                          "px-3 py-1 text-xs font-semibold uppercase border rounded-full",
                          statusColors[ingredient.status]
                        )}
                      >
                        {ingredient.status === 'compliant' && 'Compliant'}
                        {ingredient.status === 'conditional' && 'Conditional'}
                        {ingredient.status === 'noncompliant' && 'Not Compliant'}
                      </Badge>
                      
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-[#8B8680]" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#8B8680]" />
                      )}
                    </div>
                  </button>
                  
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#E5E3DF] bg-[#FDFCFB] animate-in slide-in-from-top-2 duration-200">
                      <div className="flex gap-3">
                        <div className="w-1 bg-conditional/30 rounded-full flex-shrink-0" />
                        <div>
                          <p className="text-xs font-manrope font-semibold text-[#8B8680] uppercase mb-2">
                            Why?
                          </p>
                          <p className="text-sm text-[#6B6560] leading-relaxed">
                            {ingredient.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </section>

        {/* Disclaimer */}
        <Card className="p-6 border border-[#E5E3DF] rounded-2xl bg-[#FBF9F6]">
          <p className="text-sm text-[#6B6560] leading-relaxed">
            <strong className="font-semibold text-charcoal">Disclaimer:</strong> Results are provided by backend analysis and are for informational purposes only. 
            Always verify ingredients with manufacturers when in doubt about dietary compliance.
          </p>
        </Card>
      </div>
    </div>
  );
}
