import { Select } from '../Select';
import { useLocale } from '../locale';
import '../styles/page-size-select.css';

interface PageSizeSelectProps {
  value: number;
  options: number[];
  onChange: (size: number) => void;
}

export function PageSizeSelect({ value, options, onChange }: PageSizeSelectProps) {
  const { t } = useLocale();
  const sizes = options.includes(value) ? options : [...options, value];

  return <div className="at-page-size">
    <span>{t('pagination.perPage')}</span>
    <Select
      size="sm"
      aria-label={t('pagination.pageSize')}
      options={sizes.map(size => ({ label: String(size), value: String(size) }))}
      value={String(value)}
      popupClassName="at-page-size__popup"
      onChange={selected => { if (typeof selected === 'string') onChange(Number(selected)); }}
    />
    <span>{t('pagination.items')}</span>
  </div>;
}
