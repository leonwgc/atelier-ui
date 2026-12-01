import { useLocale } from './locale';
import { type HTMLAttributes } from 'react';
import './styles/theme.css';
import './styles/pagination.css';
import { Button } from './Button';
import { PageSizeSelect } from './internal/PageSizeSelect';
import { cx } from './utils';

export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  current: number;
  pageSize: number;
  total: number;
  onChange: (page: number, pageSize: number) => void;
  pageSizeOptions?: number[];
  showSizeChanger?: boolean;
}

export function Pagination({ current, pageSize, total, onChange, pageSizeOptions = [10, 20, 50], showSizeChanger = false, className, ...props }: PaginationProps) {
  const { t } = useLocale();

  const pages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(Math.max(1, current), pages);
  const start = Math.max(1, Math.min(page - 2, pages - 4));
  const pageNumbers = Array.from({ length: Math.min(5, pages) }, (_, index) => start + index);
  return <nav {...props} aria-label={t('pagination.label')} className={cx('at-pagination', className)}>
    <span className="at-pagination__total">{t('pagination.total', { total })}</span>
    {showSizeChanger && <PageSizeSelect value={pageSize} options={pageSizeOptions} onChange={size => onChange(1, size)} />}
    <Button size="sm" aria-label={t('common.previous')} disabled={page <= 1} onClick={() => onChange(page - 1, pageSize)}>{t('common.previous')}</Button>
    {pageNumbers.map(number => <Button size="sm" key={number}
      aria-label={t('pagination.page', { page: number })}
      aria-current={number === page ? 'page' : undefined}
      className={number === page ? 'at-pagination__page--active' : undefined}
      onClick={() => onChange(number, pageSize)}>{number}</Button>)}
    {pages > 5 && <span aria-hidden="true">…</span>}
    <Button size="sm" aria-label={t('common.next')} disabled={page >= pages} onClick={() => onChange(page + 1, pageSize)}>{t('common.next')}</Button>
  </nav>;
}
