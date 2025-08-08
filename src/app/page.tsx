'use client';

import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import Image from "next/image";
import ContextualTooltip from '@/components/common/ContextualTooltip';
import { useTooltipManager } from '@/hooks/useTooltipManager';

export default function Home() {
  const { resetTooltipById } = useTooltipManager();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleResetTooltip = () => {
    if (isClient) {
      resetTooltipById('home_page_intro_tooltip');
      alert('Tooltip state reset for home_page_intro_tooltip!');
    }
  };

  if (!isClient) {
    return null; // Or a loading spinner
  }

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <ContextualTooltip
          tooltipId="home_page_intro_tooltip"
          content="This is a new feature! Click 'Next' to explore your options."
          triggerOn="manual"
          initialOpen={true}
        >
          <ol className="list-inside list-decimal text-sm/6 text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
            <li className="mb-2 tracking-[-.01em]">
              Get started by prompting{" "}
              <code className="bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5 rounded font-[family-name:var(--font-geist-mono)] font-semibold">
                Alchemi will help to build your app
              </code>
              .
            </li>
            <li className="tracking-[-.01em]">
              Scope the features, Brainstorm the implementation plan, Generate the code and Deploy it.
            </li>
            <li className="tracking-[-.01em]">
              Alchemi uses Vercel for deployment.
            </li>
          </ol>
        </ContextualTooltip>
        <Button onClick={handleResetTooltip} className="mt-4">Reset Intro Tooltip</Button>
      </main>
    </div>
  );
}

