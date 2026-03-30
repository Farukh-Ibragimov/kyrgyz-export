export interface StepsToExportProps {
  stepNumber: number;
  title: string;
  isActive?: boolean;
  onClick: (stepNumber: number) => void;
  className?: string;
}
