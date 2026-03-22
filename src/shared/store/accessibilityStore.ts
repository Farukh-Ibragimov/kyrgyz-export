import { create } from 'zustand';

type AccessibilityState = {
  isLowVisionMode: boolean;
  toggleLowVisionMode: () => void;
};

export const useAccessibilityStore = create<AccessibilityState>((set) => ({
  isLowVisionMode: false,
  toggleLowVisionMode: () =>
    set((state) => ({
      isLowVisionMode: !state.isLowVisionMode,
    })),
}));

