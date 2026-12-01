import './styles/theme.css';
import './styles/grid.css';
import type { CSSProperties, ReactNode } from 'react';
import { cx } from './utils';

export type GridSize = number | { xs?: number; sm?: number; md?: number; lg?: number };
export interface GridProps { columns?: GridSize; gap?: number | string; children: ReactNode; className?: string }
export interface GridColProps { span?: GridSize; children: ReactNode; className?: string }

function sizeVariables(name: 'columns' | 'span', size: GridSize, desktop: number, mobile: number): CSSProperties {
  const values = typeof size === 'number' ? { xs: mobile, sm: size } : size;
  const xs = values.xs ?? mobile;
  const sm = values.sm ?? (typeof size === 'object' && size.xs != null ? xs : desktop);
  const md = values.md ?? sm;
  return {
    [`--at-grid-${name}-xs`]: xs,
    [`--at-grid-${name}-sm`]: sm,
    [`--at-grid-${name}-md`]: md,
    [`--at-grid-${name}-lg`]: values.lg ?? md,
  } as CSSProperties;
}

export function Grid({ columns = 24, gap = 16, children, className }: GridProps) {
  return <div className={cx('at-grid', className)} style={{ ...sizeVariables('columns', columns, 24, 2), gap }}>{children}</div>;
}

export function GridCol({ span = 12, children, className }: GridColProps) {
  return <div className={cx('at-grid__col', className)} style={sizeVariables('span', span, 12, 1)}>{children}</div>;
}
