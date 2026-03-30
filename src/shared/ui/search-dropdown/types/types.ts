export interface SearchDropdownProps {
  isOpen: boolean;
  onClose: () => void;
  searchValue: string;
  onSelect?: (result: SearchResult) => void;
}

export interface SearchResult {
  id: string;
  title: string;
  url: string;
}
