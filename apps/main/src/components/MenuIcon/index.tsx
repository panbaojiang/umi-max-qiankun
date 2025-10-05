// src/components/MenuIcon/index.tsx
import React from 'react';
import * as icons from '@ant-design/icons';
import { QuestionCircleOutlined } from '@ant-design/icons';

export type MenuIconName = keyof typeof icons;

interface MenuIconProps {
  name?: MenuIconName | string;
  className?: string;
  style?: React.CSSProperties;
}

const MenuIcon: React.FC<MenuIconProps> = ({ name, className, style }) => {
  if (!name) return null;
  
  const IconComponent = (
    name in icons 
      ? icons[name as keyof typeof icons] 
      : QuestionCircleOutlined
  ) as React.ComponentType<React.ComponentProps<typeof QuestionCircleOutlined>>;

  return React.createElement(IconComponent, {
    className,
    style,
  });
};

export default MenuIcon;