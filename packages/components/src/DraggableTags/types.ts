export interface DraggableTagItem {
  id: string | number;
  text: string;
  [key: string]: any; // Allow additional properties
}

export interface DraggableTagGroupProps {
  /** Array of tag items to display */
  items: DraggableTagItem[];
  /** Callback when items order changes */
  onChange: (items: DraggableTagItem[]) => void;
  /** Custom className for the container */
  className?: string;
  /** Custom style for the container */
  style?: React.CSSProperties;
  /** Whether the tags are disabled */
  disabled?: boolean;
  /** Custom render function for each tag */
  renderTag?: (item: DraggableTagItem, index: number) => React.ReactNode;
  /** Gap between tags */
  gap?: string | number;
  /** Whether to wrap tags to new line */
  wrap?: boolean;
  /** Custom tag props */
  tagProps?: Record<string, any>;
}

export interface DraggableTagProps {
  tag: DraggableTagItem;
  disabled?: boolean;
  tagProps?: Record<string, any>;
  renderTag?: (item: DraggableTagItem, index: number) => React.ReactNode;
}
