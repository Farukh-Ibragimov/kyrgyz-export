import { FC } from 'react';

interface SkeletonLoaderProps {
  type?: 'hero' | 'text' | 'card' | 'button';
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export const SkeletonLoader: FC<SkeletonLoaderProps> = ({ 
  type = 'text', 
  width, 
  height, 
  lines = 1 
}) => {
  const baseStyle = {
    background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
    backgroundSize: '200% 100%',
    animation: 'loading 1.5s infinite',
    borderRadius: '4px',
  };

  switch (type) {
    case 'hero':
      return (
        <div style={{
          ...baseStyle,
          width: width || '100%',
          height: height || '400px',
          borderRadius: '8px',
        }} />
      );
    
    case 'text':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {Array.from({ length: lines }).map((_, i) => (
            <div
              key={i}
              style={{
                ...baseStyle,
                width: i === 0 ? '60%' : '100%',
                height: '16px',
              }}
            />
          ))}
        </div>
      );
    
    case 'card':
      return (
        <div style={{
          ...baseStyle,
          width: width || '300px',
          height: height || '200px',
          borderRadius: '8px',
        }} />
      );
    
    case 'button':
      return (
        <div style={{
          ...baseStyle,
          width: width || '120px',
          height: height || '40px',
          borderRadius: '20px',
        }} />
      );
    
    default:
      return <div style={baseStyle} />;
  }
};
