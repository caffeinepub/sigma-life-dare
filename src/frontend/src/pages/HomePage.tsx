import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MainContent } from '@/components/MainContent';
import { DailyChallenge } from '@/components/DailyChallenge';
import { ReportDialog } from '@/components/ReportDialog';
import { SafetyDisclaimer } from '@/components/SafetyDisclaimer';
import { useGetAllContent, useInitializeContent } from '@/hooks/useQueries';
import { Difficulty, ContentType, Category } from '../backend';

export default function HomePage() {
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.easy);
  const [category, setCategory] = useState<Category | null>(null);
  const [showDailyChallenge, setShowDailyChallenge] = useState(false);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);
  const [currentContentId, setCurrentContentId] = useState<bigint | null>(null);

  const { data: allContent, isLoading } = useGetAllContent();
  const initializeContent = useInitializeContent();

  // Initialize content if empty
  useEffect(() => {
    if (!isLoading && allContent && allContent.length === 0) {
      initializeContent.mutate();
    }
  }, [allContent, isLoading]);

  const handleReportClick = (contentId: bigint) => {
    setCurrentContentId(contentId);
    setReportDialogOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <SafetyDisclaimer />
        
        {showDailyChallenge ? (
          <DailyChallenge
            onClose={() => setShowDailyChallenge(false)}
            onReport={handleReportClick}
          />
        ) : (
          <MainContent
            difficulty={difficulty}
            category={category}
            onDifficultyChange={setDifficulty}
            onCategoryChange={setCategory}
            onShowDailyChallenge={() => setShowDailyChallenge(true)}
            onReport={handleReportClick}
          />
        )}
      </main>

      <Footer />

      <ReportDialog
        open={reportDialogOpen}
        onOpenChange={setReportDialogOpen}
        contentId={currentContentId}
      />
    </div>
  );
}
