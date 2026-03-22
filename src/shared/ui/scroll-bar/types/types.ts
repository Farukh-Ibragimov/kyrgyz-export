export type TScrollBarItem<T extends string> = {
  key: T;
  label: string;
};

export type TScrollBarProps<T extends string> = {
  items: readonly TScrollBarItem<T>[];
  selectedKey: T;
  onSelect: (key: T) => void;
  classNameButton?: string;
};
