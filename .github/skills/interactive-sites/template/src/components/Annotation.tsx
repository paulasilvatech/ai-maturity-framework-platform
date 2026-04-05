import type { ReactNode } from 'react';
import type { AnnotationType } from '@/types';

interface AnnotationProps {
  type: AnnotationType;
  children: ReactNode;
}

const ICONS: Record<AnnotationType, string> = {
  info: '💡',
  success: '✅',
  warning: '⚠️',
  critical: '🔴',
};

export function Annotation({ type, children }: AnnotationProps) {
  return (
    <div className={`annotation annotation-${type}`}>
      <span className="mr-2">{ICONS[type]}</span>
      {children}
    </div>
  );
}
