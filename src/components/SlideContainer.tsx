import { ReactNode } from 'react';

interface SlideContainerProps {
  children: ReactNode;
  className?: string;
}

export default function SlideContainer({ children, className = '' }: SlideContainerProps) {
  return (
    <div className={`min-h-screen w-full px-4 md:px-8 py-8 pb-24 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </div>
  );
}
