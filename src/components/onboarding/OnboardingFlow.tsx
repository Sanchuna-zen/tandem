'use client';

import React, { useState, useEffect } from 'react';
import { getCurrentOnboardingStep, setCurrentOnboardingStep, setHasCompletedOnboarding } from '@/lib/onboardingState';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
// import { Progress } from '@/components/ui/progress';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface OnboardingFlowProps {
  steps: React.FC<{ onNext: () => void; onPrev: () => void; isLastStep: boolean; }>[]
}

export default function OnboardingFlow({ steps }: OnboardingFlowProps) {
  const router = useRouter();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  // useEffect(() => {
    // Ensure this runs only on the client side after hydration
    // setCurrentStepIndex(getCurrentOnboardingStep());
  // }, []);

  const CurrentStepComponent = steps[currentStepIndex];

  const handleNext = () => {
    const nextStep = currentStepIndex + 1;
    if (nextStep < steps.length) {
      setCurrentStepIndex(nextStep);
      setCurrentOnboardingStep(nextStep);
    } else {
      setHasCompletedOnboarding();
      // Delay navigation to ensure router is ready
      if (typeof window !== 'undefined') {
        router.push('/');
      }
    }
  };

  const handlePrev = () => {
    const prevStep = currentStepIndex - 1;
    if (prevStep >= 0) {
      setCurrentStepIndex(prevStep);
      setCurrentOnboardingStep(prevStep);
    }
  };

  const handleSkipOnboarding = () => {
    setHasCompletedOnboarding();
    // Delay navigation to ensure router is ready
    if (typeof window !== 'undefined') {
      router.push('/');
    }
  };

  const progressValue = ((currentStepIndex + 1) / steps.length) * 100;

  return (
    <div className="onboarding-flow-container w-full max-w-2xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        {/* <Progress value={progressValue} className="w-full h-2 rounded-full" /> */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" className="ml-4">Skip</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to skip onboarding?</AlertDialogTitle>
              <AlertDialogDescription>
                You can always complete the onboarding later from settings.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleSkipOnboarding}>Skip Onboarding</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
      <CurrentStepComponent
        onNext={handleNext}
        onPrev={handlePrev}
        isLastStep={currentStepIndex === steps.length - 1}
      />
      <div className="flex justify-between mt-8">
        {currentStepIndex > 0 && (
          <Button
            onClick={handlePrev}
            className="px-6 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition-colors"
          >
            Previous
          </Button>
        )}
        <Button
          onClick={handleNext}
          className={`px-6 py-2 rounded-md transition-colors ${
            currentStepIndex === steps.length - 1
              ? "bg-green-600 hover:bg-green-700 text-white"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {currentStepIndex === steps.length - 1 ? "Finish" : "Next"}
        </Button>
      </div>
    </div>
  );
}
