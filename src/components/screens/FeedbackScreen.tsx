import { useState } from 'react';
import { Camera, Bug, Lightbulb, Palette, MessageCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

const feedbackTypes = [
  { id: 'bug', label: 'Bug Report', icon: Bug },
  { id: 'feature', label: 'Feature Request', icon: Lightbulb },
  { id: 'ui', label: 'UI/UX Issue', icon: Palette },
  { id: 'general', label: 'General Feedback', icon: MessageCircle }
];

const communityFeedback = [
  {
    id: '1',
    type: 'Feature Request',
    title: 'Dark mode support for better night-time usage',
    votes: 124,
    status: 'In Progress',
    daysAgo: 2
  },
  {
    id: '2',
    type: 'Feature Request',
    title: 'Barcode scanner integration',
    votes: 89,
    status: 'Under Review',
    daysAgo: 5
  },
  {
    id: '3',
    type: 'Bug Report',
    title: 'Image upload fails on slow connections',
    votes: 56,
    status: 'Fixed',
    daysAgo: 7
  }
];

export default function FeedbackScreen() {
  const [selectedType, setSelectedType] = useState<string>('bug');
  const [message, setMessage] = useState('');
  const [charCount, setCharCount] = useState(0);

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    setCharCount(e.target.value.length);
  };

  return (
    <div className="min-h-screen pb-24 px-6 pt-8 bg-cream">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <header className="space-y-2">
          <h1 className="font-fraunces font-bold text-4xl text-charcoal">
            Feedback
          </h1>
          <p className="text-lg text-[#6B6560] font-manrope">
            Help improve certification accuracy
          </p>
        </header>

        {/* Share Your Feedback */}
        <section className="space-y-4">
          <h2 className="font-fraunces font-bold text-2xl text-charcoal">
            💬 Share Your Feedback
          </h2>

          <Card className="p-6 border border-[#E5E3DF] rounded-2xl bg-white space-y-6">
            {/* Feedback Type */}
            <div className="space-y-3">
              <label className="text-sm font-manrope font-medium text-[#8B8680]">
                Feedback Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {feedbackTypes.map((type) => {
                  const Icon = type.icon;
                  const isSelected = selectedType === type.id;
                  
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-3",
                        isSelected
                          ? "border-compliant bg-compliant/5"
                          : "border-[#E5E3DF] bg-white hover:border-[#C5C2BB]"
                      )}
                    >
                      <Icon className={cn("w-5 h-5", isSelected ? "text-compliant" : "text-[#8B8680]")} />
                      <span className={cn("font-manrope text-sm", isSelected ? "text-charcoal font-semibold" : "text-[#6B6560]")}>
                        {type.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Your Message */}
            <div className="space-y-3">
              <label className="text-sm font-manrope font-medium text-[#8B8680]">
                Your Message
              </label>
              <Textarea
                placeholder="Tell us what's on your mind..."
                value={message}
                onChange={handleMessageChange}
                className="min-h-[120px] rounded-xl border-[#E5E3DF] focus:border-compliant resize-none"
              />
              <div className="flex justify-between text-xs text-[#A8A39E]">
                <span>{charCount} characters</span>
                <span>Min. 10 characters</span>
              </div>
            </div>

            {/* Attach Screenshots */}
            <div className="space-y-3">
              <label className="text-sm font-manrope font-medium text-compliant flex items-center gap-2">
                <Camera className="w-4 h-4" />
                Attach Screenshots (Optional)
              </label>
              <button className="w-full p-8 border-2 border-dashed border-compliant rounded-xl bg-compliant/5 hover:bg-compliant/10 transition-colors">
                <div className="flex flex-col items-center gap-2">
                  <Camera className="w-8 h-8 text-[#8B8680]" />
                  <div className="text-center">
                    <p className="font-manrope font-medium text-charcoal">Upload Photos</p>
                    <p className="text-sm text-[#8B8680]">Max 3 images</p>
                  </div>
                </div>
              </button>
            </div>

            {/* Submit Button */}
            <Button
              disabled={charCount < 10}
              className="w-full h-12 text-base font-manrope font-semibold rounded-xl bg-compliant hover:bg-compliant/90 text-white disabled:opacity-50"
            >
              Submit Feedback
            </Button>
          </Card>
        </section>

        {/* Community Feedback */}
        <section className="space-y-4">
          <h2 className="font-fraunces font-bold text-2xl text-charcoal">
            🔥 Community Feedback
          </h2>

          <div className="space-y-3">
            {communityFeedback.map((item) => (
              <Card
                key={item.id}
                className="p-5 border border-[#E5E3DF] rounded-2xl bg-white hover:shadow-lg transition-all duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-conditional/10 text-conditional text-xs font-medium">
                          <Lightbulb className="w-3 h-3" />
                          {item.type}
                        </span>
                        <span className="text-xs text-[#A8A39E]">{item.daysAgo} days ago</span>
                      </div>
                      <p className="font-manrope text-charcoal text-sm leading-relaxed">
                        {item.title}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-[#F5F3EF] transition-colors">
                      <span className="text-xl">👍</span>
                      <span className="font-manrope font-medium text-charcoal text-sm">{item.votes}</span>
                    </button>
                    <span className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium",
                      item.status === 'In Progress' && "bg-compliant/10 text-compliant",
                      item.status === 'Under Review' && "bg-conditional/10 text-conditional",
                      item.status === 'Fixed' && "bg-[#8B8680]/10 text-[#8B8680]"
                    )}>
                      {item.status}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
