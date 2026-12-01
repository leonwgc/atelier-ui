import { type HTMLAttributes, type ReactNode } from 'react';
import './styles/theme.css';
import './styles/card.css';
import { Skeleton } from './Skeleton';
import { cx } from './utils';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  extra?: ReactNode;
  cover?: ReactNode;
  actions?: ReactNode;
  loading?: boolean;
  hoverable?: boolean;
  bordered?: boolean;
  children?: ReactNode;
}

export function Card({ title, extra, cover, actions, loading = false, hoverable = false, bordered = true, children, className, ...props }: CardProps) {
  return <div {...props} className={cx('at-card', hoverable && 'at-card--hoverable', !bordered && 'at-card--borderless', className)}>{(title || extra) && <div className="at-card__header">{title && <h3>{title}</h3>}{extra && <div className="at-card__extra">{extra}</div>}</div>}{cover && <div className="at-card__cover">{cover}</div>}
    <div className="at-card__body">{loading ? <Skeleton active /> : children}</div>
    {actions && <div className="at-card__actions">{actions}</div>}
  </div>;
}
