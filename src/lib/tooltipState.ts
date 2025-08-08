const TOOLTIP_STATE_KEY = 'app_tooltip_state';

interface TooltipStates {
  [key: string]: boolean; // key is tooltipId, boolean is true if dismissed
}

const getTooltipStates = (): TooltipStates => {
  if (typeof window === 'undefined') {
    return {};
  }
  const state = localStorage.getItem(TOOLTIP_STATE_KEY);
  return state ? JSON.parse(state) : {};
};

const setTooltipStates = (states: TooltipStates) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TOOLTIP_STATE_KEY, JSON.stringify(states));
  }
};

export const hasTooltipBeenDismissed = (tooltipId: string): boolean => {
  const states = getTooltipStates();
  return states[tooltipId] === true;
};

export const dismissTooltip = (tooltipId: string) => {
  const states = getTooltipStates();
  states[tooltipId] = true;
  setTooltipStates(states);
};

export const resetTooltipState = (tooltipId: string) => {
  const states = getTooltipStates();
  delete states[tooltipId];
  setTooltipStates(states);
};
