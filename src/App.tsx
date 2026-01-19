import { useState, useEffect } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { CrisisOrb } from './components/CrisisOrb';
import { Navigation } from './components/Navigation';
import { IntroAnimation } from './components/IntroAnimation';
import { HomePage } from './components/pages/HomePage';
import { AITherapistPage } from './components/pages/AITherapistPage';
import { FindTherapistPage } from './components/pages/FindTherapistPage';
import { WellnessDashboard } from './components/pages/WellnessDashboard';
import { CrisisModePage } from './components/pages/CrisisModePage';
import { EscapeRoomsPage } from './components/pages/EscapeRoomsPage';
import { JournalPage } from './components/pages/JournalPage';

type Page = 'home' | 'ai-therapist' | 'find-therapist' | 'dashboard' | 'crisis' | 'escape-rooms' | 'journal';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isNegativeEmotion, setIsNegativeEmotion] = useState(false);

  useEffect(() => {
    // Simulate emotion detection - in real app, this would use AI sentiment analysis
    const checkEmotion = setInterval(() => {
      // Random chance for demo purposes
      setIsNegativeEmotion(Math.random() < 0.1);
    }, 10000);

    return () => clearInterval(checkEmotion);
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  const handleCrisisActivation = () => {
    setCurrentPage('crisis');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  if (showIntro) {
    return <IntroAnimation onComplete={handleIntroComplete} />;
  }

  return (
    <div className="min-h-screen">
      <CustomCursor />

      {currentPage !== 'crisis' && (
        <>
          <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
          <CrisisOrb
            isNegativeEmotion={isNegativeEmotion}
            onActivate={handleCrisisActivation}
          />
        </>
      )}

      {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
      {currentPage === 'ai-therapist' && <AITherapistPage />}
      {currentPage === 'find-therapist' && <FindTherapistPage />}
      {currentPage === 'dashboard' && <WellnessDashboard />}
      {currentPage === 'crisis' && <CrisisModePage onNavigate={handleNavigate} />}
      {currentPage === 'escape-rooms' && <EscapeRoomsPage />}
      {currentPage === 'journal' && <JournalPage />}
    </div>
  );
}
