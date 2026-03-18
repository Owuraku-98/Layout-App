import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
}

export const Column: React.FC<LayoutProps> = ({ 
  children, 
  className = '', 
  gap = 4, 
  align = 'stretch',
  justify = 'start'
}) => {
  const alignMap = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };

  const justifyMap = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly',
  };

  return (
    <div className={`flex flex-col gap-${gap} ${alignMap[align]} ${justifyMap[justify]} ${className}`}>
      {children}
    </div>
  );
};

export const Row: React.FC<LayoutProps> = ({ 
  children, 
  className = '', 
  gap = 4, 
  align = 'center',
  justify = 'start'
}) => {
  const alignMap = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };

  const justifyMap = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly',
  };

  return (
    <div className={`flex flex-row gap-${gap} ${alignMap[align]} ${justifyMap[justify]} ${className}`}>
      {children}
    </div>
  );
};

interface ContainerProps {
  children?: React.ReactNode;
  className?: string;
  padding?: string | number;
  margin?: string | number;
  width?: string | number;
  height?: string | number;
  color?: string;
  borderRadius?: string;
  boxShadow?: string;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  padding,
  margin,
  width,
  height,
  color,
  borderRadius,
  boxShadow,
}) => {
  const style: React.CSSProperties = {
    padding: typeof padding === 'number' ? `${padding * 4}px` : padding,
    margin: typeof margin === 'number' ? `${margin * 4}px` : margin,
    width,
    height,
    backgroundColor: color,
    borderRadius,
    boxShadow,
  };

  return (
    <div style={style} className={className}>
      {children}
    </div>
  );
};
