export interface SearchOption {
  id: string;
  name?: string;
  title?: string;
  value: string;
}

export interface SearchFilterBarProps {
  data: SearchOption[];
  selected: string[];
  onSearchChange: (selected: string[]) => void;
  className?: string;
}
