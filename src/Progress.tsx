import { useLocale } from './locale';
import { type HTMLAttributes, type ReactNode } from 'react';
import './styles/theme.css';
import './styles/progress.css';
import { cx } from './utils';

export type ProgressStatus = 'normal' | 'active' | 'success' | 'exception';
export interface ProgressProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  percent: number;
  type?: 'line' | 'circle' | 'dashboard';
  status?: ProgressStatus;
  showInfo?: boolean;
  strokeColor?: string;
  label?: ReactNode;
}

export function Progress({ percent, type = 'line', status, showInfo = true, strokeColor, label, className, ...props }: ProgressProps) {
  const { t } = useLocale();

  const value = Math.max(0, Math.min(100, percent));
  const resolvedStatus = status ?? (value === 100 ? 'success' : 'normal');
  if (type !== 'line') {
    const sweep = type === 'dashboard' ? 75 : 100;
    const rotation = type === 'dashboard' ? 135 : -90;
    return <div {...props} className={cx('at-progress', 'at-progress--radial', `at-progress--${resolvedStatus}`, className)}
      role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}
      aria-label={props['aria-label'] ?? (typeof label === 'string' ? label : t('progress.label'))}>
      <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <g transform={`rotate(${rotation} 50 50)`} fill="none" strokeWidth="6" strokeLinecap="round">
          <circle className="at-progress__ring-track" cx="50" cy="50" r="46" pathLength="100" strokeDasharray={`${sweep} 100`} />
          {value > 0 && <circle className="at-progress__ring" cx="50" cy="50" r="46" pathLength="100"
            stroke={strokeColor} strokeDasharray={`${sweep * value / 100} 100`} />}
        </g>
      </svg>
      {showInfo && <span className="at-progress__ring-label">{label ?? `${value}%`}</span>}
    </div>;
  }
  return <div {...props} className={cx('at-progress', `at-progress--${resolvedStatus}`, className)}><div className="at-progress__track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} aria-label={typeof label === 'string' ? label : t('progress.label')}><span className="at-progress__bar" style={{ width: `${value}%`, ...(strokeColor ? { backgroundColor: strokeColor } : {}) }} /></div>{showInfo && <span className="at-progress__info">{label ?? `${value}%`}</span>}</div>;
}
