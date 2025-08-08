'use client';

import React from 'react';
import ContextualTooltip from '../common/ContextualTooltip';
import { Button } from '@/components/ui/button';

interface StepProps {
  onNext: () => void;
  onPrev: () => void;
  isLastStep: boolean;
}

export default function Step3Features({ onNext, onPrev, isLastStep }: StepProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      <h2 className="text-3xl font-bold mb-4">Discover Key Features</h2>
      <p className="text-lg mb-6">Explore powerful tools designed to simplify your tasks and boost your productivity. Don't worry, we'll guide you every step of the way.</p>
      <ul className="list-disc list-inside text-left text-base mb-6 w-full max-w-xs">
        <li className="flex items-center justify-between">
          <span>Intuitive Dashboard for quick overviews.</span>
          <ContextualTooltip content="Your central hub for all important information." triggerOn="hover">
            <Button variant="ghost" size="sm">?</Button>
          </ContextualTooltip>
        </li>
        <li className="flex items-center justify-between">
          <span>Smart Reminders to keep you on track.</span>
          <ContextualTooltip content="Never miss a deadline or important task again." triggerOn="hover">
            <Button variant="ghost" size="sm">?</Button>
          </ContextualTooltip>
        </li>
        <li className="flex items-center justify-between">
          <span>Customizable Reports for insights.</span>
          <ContextualTooltip content="Generate detailed reports tailored to your needs." triggerOn="hover">
            <Button variant="ghost" size="sm">?</Button>
          </ContextualTooltip>
        </li>
      </ul>
    </div>
  );
}
