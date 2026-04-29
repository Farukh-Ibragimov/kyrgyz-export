// Export basic components by default for better tree-shaking
export * from './basic';

// Heavy components should be imported separately
// import { MultiContainer } from '@shared/ui/components';
// import { ImageSlider } from '@shared/ui/components';

// Re-export SuccessModal separately as it's commonly used but heavy
export { SuccessModal } from './successModal/view/SuccessModal';

// Export all lazy loading utilities
export * from './lazy';
