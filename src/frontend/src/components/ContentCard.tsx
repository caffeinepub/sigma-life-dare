import { useState } from 'react';
import { CheckCircle2, SkipForward, Flag } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { type TruthOrDare } from '../backend';

interface ContentCardProps {
  content: TruthOrDare;
  isCompleted: boolean;
  onComplete: (contentId: bigint) => void;
  onNext: () => void;
  onReport: (contentId: bigint) => void;
}

export function ContentCard({ content, isCompleted, onComplete, onNext, onReport }: ContentCardProps) {
  const [reflection, setReflection] = useState('');
  const [showReflection, setShowReflection] = useState(false);

  const handleComplete = () => {
    onComplete(content.id);
    toast.success('Great job! Challenge completed!', {
      description: reflection ? 'Your reflection has been saved locally.' : undefined,
    });
    
    // Save reflection to localStorage
    if (reflection) {
      const reflections = JSON.parse(localStorage.getItem('reflections') || '{}');
      reflections[content.id.toString()] = {
        text: reflection,
        date: new Date().toISOString(),
      };
      localStorage.setItem('reflections', JSON.stringify(reflections));
    }
  };

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      confidence: 'Confidence',
      social: 'Social',
      selfReflection: 'Self-Reflection',
      productivity: 'Productivity',
      kindness: 'Kindness',
      fun: 'Fun',
    };
    return labels[category] || category;
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors: Record<string, string> = {
      easy: 'bg-chart-2/20 text-chart-2 border-chart-2/30',
      medium: 'bg-chart-3/20 text-chart-3 border-chart-3/30',
      hard: 'bg-chart-1/20 text-chart-1 border-chart-1/30',
    };
    return colors[difficulty] || '';
  };

  return (
    <Card className="shadow-lg">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="capitalize">
              {content.contentType}
            </Badge>
            <Badge variant="outline" className={getDifficultyColor(content.difficulty)}>
              {content.difficulty}
            </Badge>
            <Badge variant="outline">{getCategoryLabel(content.category)}</Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 shrink-0"
            onClick={() => onReport(content.id)}
          >
            <Flag className="h-4 w-4" />
            <span className="sr-only">Report</span>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 p-6 text-center">
          <p className="text-xl font-medium leading-relaxed">{content.contentText}</p>
        </div>

        {isCompleted && (
          <div className="flex items-center justify-center gap-2 text-sm text-green-600 dark:text-green-400">
            <img
              src="/assets/generated/completion-check-transparent.dim_32x32.png"
              alt=""
              className="h-5 w-5"
            />
            <span className="font-medium">Completed!</span>
          </div>
        )}

        {!isCompleted && showReflection && (
          <div className="space-y-2">
            <Label htmlFor="reflection">Your Reflection (Optional)</Label>
            <Textarea
              id="reflection"
              placeholder="How did it go? What did you learn?"
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-col gap-2 sm:flex-row">
        {!isCompleted ? (
          <>
            <Button
              onClick={() => {
                if (showReflection) {
                  handleComplete();
                } else {
                  setShowReflection(true);
                }
              }}
              className="flex-1 gap-2"
              variant="default"
            >
              <CheckCircle2 className="h-4 w-4" />
              {showReflection ? 'Confirm Done' : 'Mark as Done'}
            </Button>
            <Button onClick={onNext} variant="outline" className="flex-1 gap-2">
              <SkipForward className="h-4 w-4" />
              Next
            </Button>
          </>
        ) : (
          <Button onClick={onNext} className="w-full gap-2">
            <SkipForward className="h-4 w-4" />
            Next Challenge
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
