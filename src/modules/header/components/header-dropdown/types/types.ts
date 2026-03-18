export type DropdownProps = {
  label: string;
  items: {
    id: string | number;
    element: string;
    path: string;
  }[];
  color?: 'black' | 'white';
};
