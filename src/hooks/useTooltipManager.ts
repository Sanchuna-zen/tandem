'use client';

import { useState, useEffect, useCallback } from 'react';
import { hasTooltipBeenDismissed, dismissTooltip, resetTooltipState } from '@/lib/tooltipState';

interface TooltipManager {
  shouldShowTooltip: (tooltipId: string) => boolean;
  dismissTooltipById: (tooltipId: string) => void;
  resetTooltipById: (tooltipId: string) => void;
}

export const useTooltipManager = (): TooltipManager => {
  const [dismissedTooltips, setDismissedTooltips] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Initialize dismissedTooltips from local storage on mount
    const initialDismissed = new Set<string>();
    // Iterate through all possible tooltip IDs to check their status
    // For this mock, we'll assume a list of known tooltip IDs or dynamically check
    // In a real app, you might pass a list of all active tooltip IDs to this hook
    // For now, we rely on `hasTooltipBeenDismissed` to check each ID as needed.
    setDismissedTooltips(initialDismissed);
  }, []);

  const shouldShowTooltip = useCallback((tooltipId: string): boolean => {
    return !hasTooltipBeenDismissed(tooltipId);
  }, []);

  const dismissTooltipById = useCallback((tooltipId: string) => {
    dismissTooltip(tooltipId);
    setDismissedTooltips((prev) => new Set(prev).add(tooltipId));
  }, []);

  const resetTooltipById = useCallback((tooltipId: string) => {
    resetTooltipState(tooltipId);
    setDismissedTooltips((prev) => {
      const newSet = new Set(prev);
      newSet.delete(tooltipId);
      return newSet;
    });
  }, []);

  return {
    shouldShowTooltip,
    dismissTooltipById,
    resetTooltipById,
  };
};
