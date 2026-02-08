import { ArrowLeft, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetDailyChallenge } from '@/hooks/useQueries';

interface DailyChallengeProps {
  onClose: () => void;
  onReport: (contentId: bigint) => void;
}

export function DailyChallenge({ onClose, onReport }: DailyChallengeProps) {
  const { data: challenge, isLoading } = useGetDailyChallenge();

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

  return (
    <div className="container py-8">
      <div className="mx-auto max-w-2xl space-y-6">
        <Button onClick={onClose} variant="ghost" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Main
        </Button>

        <Card className="shadow-xl">
          <CardHeader className="space-y-4 text-center">
            <div className="flex justify-center">
              <img
                src="/assets/generated/daily-challenge-badge-transparent.dim_64x64.png"
                alt="Daily Challenge"
                className="h-16 w-16"
              />
            </div>
            <CardTitle className="text-2xl">Today's Special Challenge</CardTitle>
            <p className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-24 w-full" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-20" />
                </div>
              </div>
            ) : challenge ? (
              <>
                <div className="rounded-lg bg-gradient-to-br from-chart-1/10 to-chart-2/10 p-8 text-center">
                  <p className="text-2xl font-semibold leading-relaxed">{challenge.contentText}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="capitalize">
                      {challenge.contentType}
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                      {challenge.difficulty}
                    </Badge>
                    <Badge variant="outline">{getCategoryLabel(challenge.category)}</Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2"
                    onClick={() => onReport(challenge.id)}
                  >
                    <Flag className="h-4 w-4" />
                    Report
                  </Button>
                </div>

                <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-center text-sm">
                  <p className="font-medium">
                    Complete this challenge today to build consistency and positive habits!
                  </p>
                </div>
              </>
            ) : (
              <div className="py-8 text-center text-muted-foreground">
                <p>No daily challenge available yet.</p>
                <p className="text-sm">Check back tomorrow!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
