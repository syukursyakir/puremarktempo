import { useState } from 'react';
import { Info } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { defaultPreferences, availableAllergens } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function ProfileScreen() {
  const [preferences, setPreferences] = useState(defaultPreferences);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleToggle = (key: 'halal' | 'kosher') => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
    showConfirmationMessage();
  };

  const handleAllergenToggle = (allergen: string) => {
    setPreferences(prev => ({
      ...prev,
      allergens: prev.allergens.includes(allergen)
        ? prev.allergens.filter(a => a !== allergen)
        : [...prev.allergens, allergen]
    }));
    showConfirmationMessage();
  };

  const showConfirmationMessage = () => {
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 2000);
  };

  return (
    <div className="min-h-screen pb-24 px-6 pt-8">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <header className="space-y-2">
          <h1 className="font-fraunces font-bold text-4xl text-charcoal">
            Preferences
          </h1>
          <p className="text-lg text-[#6B6560] font-manrope">
            Customize your dietary requirements
          </p>
        </header>

        {/* Confirmation Message */}
        {showConfirmation && (
          <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
            <Card className="px-6 py-3 bg-compliant text-white shadow-lg rounded-xl border-0">
              <p className="font-manrope font-medium">Preferences updated</p>
            </Card>
          </div>
        )}

        {/* Dietary Preferences */}
        <section className="space-y-4">
          <h2 className="font-fraunces font-bold text-2xl text-charcoal">
            Dietary Requirements
          </h2>
          
          <Card className="p-6 border border-[#E5E3DF] rounded-2xl bg-white space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-manrope font-semibold text-charcoal">
                  Halal
                </h3>
                <p className="text-sm text-[#8B8680]">
                  Check ingredients against Halal standards
                </p>
              </div>
              <Switch
                checked={preferences.halal}
                onCheckedChange={() => handleToggle('halal')}
                className="data-[state=checked]:bg-compliant"
              />
            </div>

            <div className="h-px bg-[#E5E3DF]" />

            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="font-manrope font-semibold text-charcoal">
                  Kosher
                </h3>
                <p className="text-sm text-[#8B8680]">
                  Check ingredients against Kosher standards
                </p>
              </div>
              <Switch
                checked={preferences.kosher}
                onCheckedChange={() => handleToggle('kosher')}
                className="data-[state=checked]:bg-compliant"
              />
            </div>
          </Card>
        </section>

        {/* Allergen Selection */}
        <section className="space-y-4">
          <h2 className="font-fraunces font-bold text-2xl text-charcoal">
            Allergen Alerts
          </h2>
          
          <Card className="p-6 border border-[#E5E3DF] rounded-2xl bg-white">
            <p className="text-sm text-[#6B6560] mb-4">
              Select allergens you want to be alerted about
            </p>
            
            <div className="flex flex-wrap gap-2">
              {availableAllergens.map(allergen => {
                const isSelected = preferences.allergens.includes(allergen);
                
                return (
                  <button
                    key={allergen}
                    onClick={() => handleAllergenToggle(allergen)}
                    className="transition-all duration-200"
                  >
                    <Badge
                      className={cn(
                        "px-4 py-2 text-sm font-medium rounded-full border-2 cursor-pointer transition-all duration-200",
                        isSelected
                          ? "bg-caution text-white border-caution hover:bg-caution/90"
                          : "bg-white text-[#8B8680] border-[#E5E3DF] hover:border-caution hover:text-caution"
                      )}
                    >
                      {allergen}
                    </Badge>
                  </button>
                );
              })}
            </div>
          </Card>
        </section>

        {/* Information Card */}
        <Card className="p-6 border border-[#E5E3DF] rounded-2xl bg-[#FBF9F6]">
          <div className="flex gap-4">
            <Info className="w-5 h-5 text-conditional flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h3 className="font-manrope font-semibold text-charcoal">
                How It Works
              </h3>
              <p className="text-sm text-[#6B6560] leading-relaxed">
                Your preferences are used by our backend analysis system to evaluate ingredients. 
                The system checks each ingredient against your selected dietary requirements and allergen concerns, 
                providing detailed compliance information for every scan.
              </p>
            </div>
          </div>
        </Card>

        {/* Account Section */}
        <section className="space-y-4">
          <h2 className="font-fraunces font-bold text-2xl text-charcoal">
            Account
          </h2>
          
          <Card className="p-6 border border-[#E5E3DF] rounded-2xl bg-white">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-[#8B8680] mb-1">Version</p>
                <p className="font-manrope font-medium text-charcoal">1.0.0 (Prototype)</p>
              </div>
              
              <div className="h-px bg-[#E5E3DF]" />
              
              <div>
                <p className="text-sm text-[#8B8680] mb-1">Status</p>
                <Badge className="bg-conditional/10 text-conditional border-conditional/20 px-3 py-1">
                  UI Prototype
                </Badge>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}
