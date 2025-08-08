'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import ContextualTooltip from '../common/ContextualTooltip';

interface StepProps {
  onNext: () => void;
  onPrev: () => void;
  isLastStep: boolean;
}

export default function Step1Welcome({ onNext }: StepProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      <h2 className="text-3xl font-bold mb-4">Welcome to Our App!</h2>
      <p className="text-lg mb-6">We're excited to have you on board. This quick onboarding will help you get familiar with everything.</p>
      <ContextualTooltip
        content="This is your first step to a seamless experience!"
        triggerOn="hover"
      >
        <Button
          onClick={onNext}
          className="px-8 py-3 bg-blue-600 text-white rounded-md text-xl font-semibold hover:bg-blue-700 transition duration-300"
        >
          Let's Begin!
        </Button>
      </ContextualTooltip>
    </div>
  );
}
