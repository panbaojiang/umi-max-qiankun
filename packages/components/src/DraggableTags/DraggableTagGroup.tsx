import React from 'react';
import {
  closestCenter,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  arrayMove,
  horizontalListSortingStrategy,
  SortableContext,
} from '@dnd-kit/sortable';
import { Flex } from 'antd';
import DraggableTag from './DraggableTag';
import type { DraggableTagGroupProps, DraggableTagItem } from './types';

const DraggableTagGroup: React.FC<DraggableTagGroupProps> = props => {
  const {
    items,
    onChange,
    className,
    style,
    disabled = false,
    renderTag,
    gap = '4px 0',
    wrap = true,
    tagProps = {},
  } = props;

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Require 8px of movement before drag starts
      },
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || disabled) {
      return;
    }

    if (active.id !== over.id) {
      const oldIndex = items.findIndex(item => item.id === active.id);
      const newIndex = items.findIndex(item => item.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const newItems = arrayMove(items, oldIndex, newIndex);
        onChange(newItems);
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragEnd={handleDragEnd}
      collisionDetection={closestCenter}
    >
      <SortableContext
        items={items.map(item => item.id)}
        strategy={horizontalListSortingStrategy}
      >
        <Flex gap={gap} wrap={wrap} className={className} style={style}>
          {items.map((item, index) => (
            <DraggableTag
              key={item.id}
              tag={item}
              disabled={disabled}
              tagProps={tagProps}
              renderTag={renderTag}
            />
          ))}
        </Flex>
      </SortableContext>
    </DndContext>
  );
};

export default DraggableTagGroup;
