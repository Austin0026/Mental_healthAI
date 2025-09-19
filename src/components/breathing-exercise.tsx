'use client';

import { useState, useEffect } from 'react';
import { Button } from './ui/button';

const steps = [
  { name: 'Breathe In', duration: 4000 },
  { name: 'Hold', duration: 4000 },
  { name: 'Breathe Out', duration: 4000 },
  { name: 'Hold', duration: 4000 },
];

export function BreathingExercise() {
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isAnimating) {
      const nextStep = (currentStep + 1) % steps.length;
      setCurrentStep(nextStep);
      timer = setTimeout(() => {
        const nextStepRecursively = (stepIndex: number) => {
          setCurrentStep(stepIndex);
          timer = setTimeout(() => {
            nextStepRecursively((stepIndex + 1) % steps.length);
          }, steps[stepIndex].duration);
        };
        nextStepRecursively(nextStep);
      }, 1000); // Initial delay
    } else {
      setCurrentStep(-1);
    }
    return () => clearTimeout(timer);
  }, [isAnimating]);

  const toggleAnimation = () => {
    setIsAnimating(!isAnimating);
  };
  
  const currentStepData = steps[currentStep] || { name: 'Ready?', duration: 0 };
  const scale = currentStepData.name === 'Breathe In' ? 1.5 : 1;
  const durationInSeconds = currentStepData.duration / 1000;

  return (
    <div className="flex flex-col items-center justify-center gap-8 py-8">
      <div className="relative flex h-52 w-52 items-center justify-center">
        <div
          className="absolute h-full w-full rounded-full bg-accent/50 transition-transform duration-[4000ms] ease-in-out"
          style={{ transform: `scale(${isAnimating ? scale : 1})` }}
        />
        <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-background">
          <p className="text-2xl font-bold font-headline text-primary">
            {isAnimating ? currentStepData.name : 'Start'}
          </p>
        </div>
      </div>
      <div className="text-center">
        {isAnimating && (
          <p className="text-lg text-muted-foreground">
            for {durationInSeconds} seconds...
          </p>
        )}
      </div>
      <Button onClick={toggleAnimation} className="w-32">
        {isAnimating ? 'Stop' : 'Begin'}
      </Button>
    </div>
  );
}
