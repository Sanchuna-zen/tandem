'use client';

import OnboardingFlow from '@/components/onboarding/OnboardingFlow';
import Step1Welcome from '@/components/onboarding/Step1Welcome';
import Step2Personalization from '@/components/onboarding/Step2Personalization';
import Step3Features from '@/components/onboarding/Step3Features';

export default function OnboardingPage() {
  const onboardingSteps = [
    Step1Welcome,
    Step2Personalization,
    Step3Features,
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <OnboardingFlow steps={onboardingSteps} />
    </div>
  );
}
