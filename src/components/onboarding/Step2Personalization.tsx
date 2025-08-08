'use client';

import React, { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import ContextualTooltip from '../common/ContextualTooltip';

interface StepProps {
  onNext: () => void;
  onPrev: () => void;
  isLastStep: boolean;
}

export default function Step2Personalization({ onNext, onPrev }: StepProps) {
  const [recommendations, setRecommendations] = useState(false);
  const [layout, setLayout] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      <h2 className="text-3xl font-bold mb-4">Personalize Your Experience</h2>
      <p className="text-lg mb-6">Tell us a bit about your preferences so we can tailor the app just for you. This helps prevent information overload later!</p>
      <div className="flex flex-col gap-4 mt-4 w-full max-w-xs">
        <div className="flex items-center space-x-2">
          <Checkbox
            id="recommendations"
            checked={recommendations}
            onCheckedChange={setRecommendations}
          />
          <Label htmlFor="recommendations">
            <ContextualTooltip content="We'll suggest content and features based on your activity." triggerOn="hover">
              Receive personalized recommendations
            </ContextualTooltip>
          </Label>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="layout"
            checked={layout}
            onCheckedChange={setLayout}
          />
          <Label htmlFor="layout">
            <ContextualTooltip content="Arrange your dashboard to prioritize what matters most to you." triggerOn="hover">
              Customize dashboard layout
            </ContextualTooltip>
          </Label>
        </div>
      </div>
    </div>
  );
}
