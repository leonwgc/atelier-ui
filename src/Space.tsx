import './styles/theme.css';
import './styles/space.css';
import { Children, Fragment, type ReactNode } from 'react';

export interface SpaceProps {
	size?: number | string;
	direction?: 'horizontal' | 'vertical';
	wrap?: boolean;
	separator?: ReactNode;
	children: ReactNode;
	className?: string;
}

export function Space({ size = 12, direction = 'horizontal', wrap = false, separator, children, className = '' }: SpaceProps) {
	return <div className={`at-space at-space--${direction} ${className}`} style={{ gap: size, flexWrap: wrap ? 'wrap' : 'nowrap' }}>{separator == null ? children : Children.toArray(children).map((child, index) => (
    <Fragment key={typeof child === 'object' && 'key' in child ? child.key : index}>
      {index > 0 && <span aria-hidden="true">{separator}</span>}{child}
    </Fragment>
  ))}</div>;
}
