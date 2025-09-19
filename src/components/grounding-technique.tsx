'use client';

import { useState } from 'react';
import { Eye, Ear, Hand, Wind, Utensils, MoveLeft, MoveRight, RotateCcw } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

const steps = [
  {
    number: 5,
    prompt: "Acknowledge 5 things you can see around you.",
    icon: <Eye className="h-12 w-12 text-primary" />,
    details: "It could be a pen, a spot on the ceiling, or anything in your surroundings."
  },
  {
    number: 4,
    prompt: "Acknowledge 4 things you can touch around you.",
    icon: <Hand className="h-12 w-12 text-primary" />,
    details: "Feel the texture of your clothing, the smooth surface of a table, etc."
  },
  {
    number: 3,
    prompt: "Acknowledge 3 things you can hear.",
    icon: <Ear className="h-12 w-12 text-primary" />,
    details: "Listen for sounds in the background, like a clock ticking or birds chirping."
  },
  {
    number: 2,
    prompt: "Acknowledge 2 things you can smell.",
    icon: <Wind className="h-12 w-12 text-primary" />,
    details: "Maybe it's the smell of coffee, or the clean scent of soap on your hands."
  },
  {
    number: 1,
    prompt: "Acknowledge 1 thing you can taste.",
    icon: <Utensils className="h-12 w-12 text-primary" />,
    details: "Take a sip of a drink, or notice the current taste in your mouth."
  },
];

export function GroundingTechnique() {
  const [currentStep, setCurrentStep] = useState(0);
  const progress = ((currentStep + 1) / steps.length) * 100;
  const isLastStep = currentStep === steps.length - 1;
  const isFirstStep = currentStep === 0;

  const handleNext = () => {
    if (!isLastStep) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
  };

  const { number, prompt, icon, details } = steps[currentStep];

  return (
    <div className="flex flex-col items-center justify-center gap-6 text-center">
      <Progress value={progress} className="w-full" />
      <div className="flex flex-col items-center gap-4 min-h-[200px] justify-center">
        <div className="bg-accent p-4 rounded-full">
            {icon}
        </div>
        <h2 className="text-2xl font-bold font-headline">{prompt}</h2>
        <p className="text-muted-foreground">{details}</p>
      </div>
      <div className="flex w-full justify-between items-center gap-4">
        <Button variant="outline" onClick={handlePrev} disabled={isFirstStep}>
          <MoveLeft className="mr-2 h-4 w-4" /> Previous
        </Button>
        {isLastStep ? (
          <Button onClick={handleRestart}>
            <RotateCcw className="mr-2 h-4 w-4" /> Restart
          </Button>
        ) : (
          <Button onClick={handleNext}>
            Next <MoveRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
