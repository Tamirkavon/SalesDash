import { useSlideNavigation } from './hooks/useSlideNavigation';
import Navigation from './components/Navigation';
import HeroSlide from './components/slides/HeroSlide';
import ExecutiveSummarySlide from './components/slides/ExecutiveSummarySlide';
import SegmentAnalysisSlide from './components/slides/SegmentAnalysisSlide';
import RegionalBreakdownSlide from './components/slides/RegionalBreakdownSlide';
import TopPerformersSlide from './components/slides/TopPerformersSlide';
import AccountPortfolioSlide from './components/slides/AccountPortfolioSlide';
import GrowthOutlookSlide from './components/slides/GrowthOutlookSlide';

const TOTAL_SLIDES = 7;

function App() {
  const { currentSlide, goTo, next, prev, onTouchStart, onTouchEnd } = useSlideNavigation(TOTAL_SLIDES);

  const slides = [
    <HeroSlide key={0} onNext={next} />,
    <ExecutiveSummarySlide key={1} />,
    <SegmentAnalysisSlide key={2} />,
    <RegionalBreakdownSlide key={3} />,
    <TopPerformersSlide key={4} />,
    <AccountPortfolioSlide key={5} />,
    <GrowthOutlookSlide key={6} />,
  ];

  return (
    <div
      className="relative min-h-screen bg-surface overflow-x-hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="transition-opacity duration-500 ease-in-out"
        key={currentSlide}
      >
        {slides[currentSlide]}
      </div>

      <Navigation
        currentSlide={currentSlide}
        totalSlides={TOTAL_SLIDES}
        onPrev={prev}
        onNext={next}
        onGoTo={goTo}
      />
    </div>
  );
}

export default App;
