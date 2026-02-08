import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DifficultySelector } from './DifficultySelector';
import { CategorySelector } from './CategorySelector';
import { ContentCard } from './ContentCard';
import { useGetContentByFilters } from '@/hooks/useQueries';
import { Difficulty, ContentType, Category } from '../backend';

interface MainContentProps {
  difficulty: Difficulty;
  category: Category | null;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onCategoryChange: (category: Category | null) => void;
  onShowDailyChallenge: () => void;
  onReport: (contentId: bigint) => void;
}

export function MainContent({
  difficulty,
  category,
  onDifficultyChange,
  onCategoryChange,
  onShowDailyChallenge,
  onReport,
}: MainContentProps) {
  const [currentTruth, setCurrentTruth] = useState<number | null>(null);
  const [currentDare, setCurrentDare] = useState<number | null>(null);
  const [completedItems, setCompletedItems] = useState<Set<bigint>>(new Set());

  const { data: truths = [] } = useGetContentByFilters(category, difficulty, ContentType.truth);
  const { data: dares = [] } = useGetContentByFilters(category, difficulty, ContentType.dare);

  const handleTruthClick = () => {
    if (truths.length === 0) return;
    const randomIndex = Math.floor(Math.random() * truths.length);
    setCurrentTruth(randomIndex);
    setCurrentDare(null);
  };

  const handleDareClick = () => {
    if (dares.length === 0) return;
    const randomIndex = Math.floor(Math.random() * dares.length);
    setCurrentDare(randomIndex);
    setCurrentTruth(null);
  };

  const handleComplete = (contentId: bigint) => {
    setCompletedItems((prev) => new Set(prev).add(contentId));
  };

  const handleNext = () => {
    if (currentTruth !== null) {
      handleTruthClick();
    } else if (currentDare !== null) {
      handleDareClick();
    }
  };

  const currentContent =
    currentTruth !== null ? truths[currentTruth] : currentDare !== null ? dares[currentDare] : null;

  return (
    <div className="container py-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Daily Challenge Button */}
        <div className="flex justify-center">
          <Button
            onClick={onShowDailyChallenge}
            size="lg"
            className="gap-2 bg-gradient-to-r from-chart-1 to-chart-2 text-white shadow-lg hover:shadow-xl transition-all"
          >
            <img
              src="/assets/generated/daily-challenge-badge-transparent.dim_64x64.png"
              alt=""
              className="h-5 w-5"
            />
            Today's Special Challenge
            <Sparkles className="h-4 w-4" />
          </Button>
        </div>

        {/* Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Customize Your Experience</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <DifficultySelector value={difficulty} onChange={onDifficultyChange} />
            <CategorySelector value={category} onChange={onCategoryChange} />
          </CardContent>
        </Card>

        {/* Main Buttons */}
        {!currentContent && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Button
              onClick={handleTruthClick}
              disabled={truths.length === 0}
              size="lg"
              className="h-32 flex-col gap-3 bg-gradient-to-br from-chart-3 to-chart-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all"
            >
              <img
                src="/assets/generated/truth-icon.dim_64x64.png"
                alt=""
                className="h-12 w-12"
              />
              Truth
            </Button>

            <Button
              onClick={handleDareClick}
              disabled={dares.length === 0}
              size="lg"
              className="h-32 flex-col gap-3 bg-gradient-to-br from-chart-1 to-chart-5 text-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all"
            >
              <img
                src="/assets/generated/dare-icon.dim_64x64.png"
                alt=""
                className="h-12 w-12"
              />
              Dare
            </Button>
          </div>
        )}

        {/* Content Display */}
        {currentContent && (
          <ContentCard
            content={currentContent}
            isCompleted={completedItems.has(currentContent.id)}
            onComplete={handleComplete}
            onNext={handleNext}
            onReport={onReport}
          />
        )}

        {/* Stats */}
        <Card className="bg-muted/50">
          <CardContent className="pt-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">{truths.length}</div>
                <div className="text-xs text-muted-foreground">Truths Available</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">{dares.length}</div>
                <div className="text-xs text-muted-foreground">Dares Available</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">{completedItems.size}</div>
                <div className="text-xs text-muted-foreground">Completed Today</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
