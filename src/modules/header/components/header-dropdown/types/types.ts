export type DropdownProps = {
  label: string;
  items: {
    id: string | number;
    element: string;
    path: string;
  }[];
  forceClose?: boolean;
  color?: 'black' | 'white';
};
