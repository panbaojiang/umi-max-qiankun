import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { Tag } from 'antd';
import type { DraggableTagProps } from './types';

const commonStyle: React.CSSProperties = {
  cursor: 'move',
  transition: 'unset', // Prevent element from shaking after drag
};

const DraggableTag: React.FC<DraggableTagProps> = props => {
  const { tag, disabled = false, tagProps = {}, renderTag } = props;
  const { listeners, transform, transition, isDragging, setNodeRef } =
    useSortable({
      id: tag.id,
      disabled,
    });

  const style = transform
    ? {
        ...commonStyle,
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        transition: isDragging ? 'unset' : transition, // Improve performance/visual effect when dragging
        opacity: isDragging ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : 'move',
      }
    : {
        ...commonStyle,
        cursor: disabled ? 'not-allowed' : 'move',
      };

  // If custom render function is provided, use it
  if (renderTag) {
    return (
      <div style={style} ref={setNodeRef} {...(disabled ? {} : listeners)}>
        {renderTag(tag, 0)}
      </div>
    );
  }

  return (
    <Tag
      style={style}
      ref={setNodeRef}
      {...(disabled ? {} : listeners)}
      {...tagProps}
    >
      {tag.text}
    </Tag>
  );
};

export default DraggableTag;
