import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDE_LABELS = ['Overview', 'Summary', 'Segments', 'Regions', 'Team', 'Accounts', 'Outlook'];

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
}

export default function Navigation({ currentSlide, totalSlides, onPrev, onNext, onGoTo }: NavigationProps) {
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 bg-white/80 backdrop-blur-xl rounded-full px-4 py-2.5 shadow-lg border border-gray-200/50">
        <button
          onClick={onPrev}
          disabled={currentSlide === 0}
          className="w-8 h-8 rounded-full flex items-center justify-center text-navy hover:bg-navy/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5 px-2">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              onClick={() => onGoTo(i)}
              className="group relative flex items-center justify-center"
              aria-label={`Go to ${SLIDE_LABELS[i]}`}
            >
              <div
                className={`rounded-full transition-all duration-300 ${
                  i === currentSlide
                    ? 'w-8 h-2.5 bg-gold'
                    : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'
                }`}
              />
              <span className="absolute -top-8 text-xs font-body bg-navy text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {SLIDE_LABELS[i]}
              </span>
            </button>
          ))}
        </div>

        <button
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          className="w-8 h-8 rounded-full flex items-center justify-center text-navy hover:bg-navy/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
