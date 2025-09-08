import React from 'react';
import { Container, ContainerProps } from '@mantine/core';

interface ResponsiveContainerProps extends Omit<ContainerProps, 'size'> {
  /** Container size following existing patterns */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'fullwidth';
}

/**
 * ResponsiveContainer Component
 *
 * A responsive container that follows the existing design system breakpoints
 * and integrates seamlessly with the current layout patterns.
 *
 * Features:
 * - Mobile-first responsive design
 * - Follows existing breakpoints (768px tablet, 1024px desktop)
 * - Consistent padding with current design system
 * - Smooth integration with existing layout
 */
export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  size = 'lg',
  children,
  style,
  ...props
}) => {
  // Map sizes to existing design system patterns
  const getSizeProps = () => {
    switch (size) {
      case 'xs':
        return { size: 420 };
      case 'sm':
        return { size: 540 };
      case 'md':
        return { size: 720 };
      case 'lg':
        return { size: 1680 }; // Matches existing max-width: 1680px
      case 'xl':
        return { size: 1920 }; // Matches existing max-width: 1920px
      case 'fullwidth':
        return { fluid: true };
      default:
        return { size: 1680 };
    }
  };

  const containerStyle = {
    // Follow existing responsive padding patterns
    paddingLeft: 'var(--container-padding, 120px)',
    paddingRight: 'var(--container-padding, 120px)',
    ...style,
  };

  return (
    <Container {...getSizeProps()} style={containerStyle} {...props}>
      {children}
    </Container>
  );
};

export default ResponsiveContainer;
