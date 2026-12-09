import { useState, useEffect } from 'react';

/**
 * Custom hook to track and step through sub-sections using native scroll progress
 * of a sticky container.
 *
 * @param {React.RefObject} trackRef - Ref to the outer scroll track element
 * @param {number} totalSteps - Total number of sub-sections/slides
 * @returns {[number, (index: number) => void]} [currentStep, jumpToStep]
 */
export function useScrollStep(trackRef, totalSteps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!trackRef.current || totalSteps <= 1) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!trackRef.current) {
            ticking = false;
            return;
          }

          const rect = trackRef.current.getBoundingClientRect();
          const totalScroll = rect.height - window.innerHeight;

          if (totalScroll > 0) {
            const scrolled = -rect.top;

            if (scrolled <= 10) {
              setCurrentStep(0);
            } else if (scrolled >= totalScroll - 10) {
              setCurrentStep(totalSteps - 1);
            } else {
              const progress = scrolled / totalScroll;
              // Map continuous scroll progress evenly to step indices with hysteresis
              const rawIndex = progress * (totalSteps - 1);
              setCurrentStep((prev) => {
                const diff = rawIndex - prev;
                if (Math.abs(diff) < 0.62) return prev;
                const index = Math.round(rawIndex);
                return Math.min(totalSteps - 1, Math.max(0, index));
              });
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount to establish position
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [trackRef, totalSteps]);

  const jumpToStep = (targetIdx) => {
    if (!trackRef.current || totalSteps <= 1) return;
    const target = Math.max(0, Math.min(totalSteps - 1, targetIdx));
    const totalScroll = trackRef.current.offsetHeight - window.innerHeight;

    // On mobile or when track is not taller than the viewport, transition directly
    if (totalScroll <= 20) {
      setCurrentStep(target);
      return;
    }

    const rect = trackRef.current.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const targetProgress = target / (totalSteps - 1);
    const targetY = sectionTop + targetProgress * totalScroll;

    setCurrentStep(target);
    window.scrollTo({
      top: targetY,
      behavior: 'smooth'
    });
  };

  return [currentStep, jumpToStep];
}
