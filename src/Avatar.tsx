import { useLocale } from './locale';
import { useEffect, useState, type HTMLAttributes } from 'react';
import './styles/theme.css';
import './styles/avatar.css';
import { cx } from './utils';

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  src?: string;
  shape?: 'circle' | 'square';
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ src, alt, name, shape = 'circle', size = 'md', className, ...props }: AvatarProps) {
  const { t } = useLocale();

  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => setImageFailed(false), [src]);
  const fallback = name?.trim().slice(0, 1).toUpperCase() || '?';
  const showImage = Boolean(src) && !imageFailed;

  return (
    <span {...(showImage ? {} : { role: 'img', 'aria-label': alt ?? name ?? t('avatar.label') })} {...props} className={cx('at-avatar', `at-avatar--${size}`, shape === 'square' && 'at-avatar--square', className)}>
      {showImage
        ? <img className="at-avatar__image" src={src} alt={alt ?? name ?? ''} onError={() => setImageFailed(true)} />
        : <span className="at-avatar__fallback" aria-hidden="true">{fallback}</span>}
    </span>
  );
}
