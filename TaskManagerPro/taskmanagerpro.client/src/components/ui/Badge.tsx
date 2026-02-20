import React from 'react';

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  size?: 'sm' | 'md';
}

export function Badge({ variant = 'default', size = 'md', children }: BadgeProps) {
  return <span className={`badge badge-${variant} badge-${size}`}>{children}</span>;
}
