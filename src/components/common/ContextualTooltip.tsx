'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import { useTooltipManager } from '@/hooks/useTooltipManager';

interface ContextualTooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  tooltipId: string; // Unique ID for the tooltip to manage its state
  triggerOn?: 'hover' | 'click' | 'manual'; // How the tooltip is initially triggered
  initialOpen?: boolean; // Whether the tooltip is open on mount (overridden by manager)
  delayDuration?: number; // Delay before showing tooltip on hover
  showDismissButton?: boolean; // Whether to show a dismiss button
  onDismiss?: () => void; // Callback when dismissed
  className?: string; // Optional class for the tooltip content
}

export default function ContextualTooltip({
  children,
  content,
  tooltipId,
  triggerOn = 'hover',
  initialOpen = false,
  delayDuration = 200,
  showDismissButton = true,
  onDismiss,
  className,
}: ContextualTooltipProps) {
  const { shouldShowTooltip, dismissTooltipById } = useTooltipManager();
  const [open, setOpen] = useState(initialOpen && shouldShowTooltip(tooltipId));
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Ensure tooltip respects the global dismissed state
    setOpen(initialOpen && shouldShowTooltip(tooltipId));
  }, [initialOpen, tooltipId, shouldShowTooltip]);

  const handleDismiss = () => {
    setOpen(false);
    dismissTooltipById(tooltipId);
    if (onDismiss) {
      onDismiss();
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (triggerOn !== 'manual' && shouldShowTooltip(tooltipId)) {
      setOpen(newOpen);
    } else if (triggerOn === 'manual') {
      setOpen(newOpen);
    }
  };

  if (!shouldShowTooltip(tooltipId) && !initialOpen) {
    return null; // Don't render if already dismissed and not forced open
  }

  return (
    <TooltipProvider delayDuration={delayDuration}>
      <Tooltip open={open} onOpenChange={handleOpenChange}>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent className={className}>
          {content}
          {showDismissButton && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDismiss}
              className="mt-2 w-full"
            >
              Dismiss
            </Button>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
