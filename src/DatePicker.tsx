import { Popover } from './Popover';
import { Calendar, type CalendarProps } from './Calendar';
import { Button } from './Button';
import { useLocale } from './locale';
import { useId, useMemo, type InputHTMLAttributes, type ReactNode } from 'react';
import './styles/theme.css';
import './styles/date-picker.css';
import { cx, useControllableState } from './utils';

export interface DatePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  picker?: 'date' | 'month' | 'week' | 'datetime-local';
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
}

function DatePickerField({ picker = 'date', label, hint, error, id, className, ...props }: DatePickerProps) {
  const { locale } = useLocale();
  const generatedId = useId();
  const inputId = id ?? `at-date-${generatedId}`;
  const helpId = `${inputId}-help`;
  return <div className={cx('at-date-picker', className)}>{label && <label className="at-date-picker__label" htmlFor={inputId}>{label}</label>}<input lang={locale} {...props} id={inputId} type={picker} className={cx('at-date-picker__input', Boolean(error) && 'at-date-picker__input--error')} aria-invalid={Boolean(error) || undefined} aria-describedby={hint || error ? helpId : undefined} />{(hint || error) && <span id={helpId} className={cx('at-date-picker__help', Boolean(error) && 'at-date-picker__help--error')}>{error ?? hint}</span>}</div>;
}

export type DateRange = [start: string, end: string];

export interface DateRangePickerProps {
  value?: DateRange;
  defaultValue?: DateRange;
  onChange?: (range: DateRange) => void;
  picker?: DatePickerProps['picker'];
  min?: string;
  max?: string;
  disabled?: boolean;
  labels?: [ReactNode, ReactNode];
}

function RangePicker({ value, defaultValue, onChange, picker, min, max, disabled, labels }: DateRangePickerProps) {
  const { t } = useLocale();
  const [[start, end], setRange] = useControllableState<DateRange>(value, defaultValue ?? ['', ''], onChange);
  const lastStart = end && (!max || end < max) ? end : max;
  const firstEnd = start && (!min || start > min) ? start : min;
  return <div className="at-date-range">
    <DatePickerField label={labels?.[0] ?? t('dateRange.start')} picker={picker} value={start} min={min} max={lastStart}
      disabled={disabled} onChange={event => setRange([event.target.value, end])} />
    <DatePickerField label={labels?.[1] ?? t('dateRange.end')} picker={picker} value={end} min={firstEnd} max={max}
      disabled={disabled} onChange={event => setRange([start, event.target.value])} />
  </div>;
}

export interface MultipleDatePickerProps extends Pick<CalendarProps, 'cellRender' | 'disabledDate'> {
  value?: string[];
  defaultValue?: string[];
  onChange?: (dates: string[]) => void;
  disabled?: boolean;
  label?: string;
}

function MultiplePicker({ value, defaultValue, onChange, label, disabled, cellRender, disabledDate }: MultipleDatePickerProps) {
  const { t } = useLocale();
  const [dates, setDates] = useControllableState(value, defaultValue ?? [], onChange);
  const selectedDates = useMemo(() => dates.map(date => new Date(date + 'T00:00:00')).filter(date => Number.isFinite(date.getTime())), [dates]);
  const name = label ?? t('dateRange.chooseDates');
  const toggle = (date: Date) => {
    const key = [String(date.getFullYear()).padStart(4, '0'), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
    setDates(current => current.includes(key) ? current.filter(item => item !== key) : [...current, key]);
  };
  return <Popover disabled={disabled} title={name} placement="bottom-start" overlayClassName="at-date-picker__panel" content={
    <Calendar fullscreen={false} selectedDates={selectedDates} defaultValue={selectedDates[0]} cellRender={cellRender} disabledDate={disabledDate} onSelect={toggle} />
  }>
    <Button disabled={disabled} aria-label={name}>{dates.length ? dates.join(', ') : name}</Button>
  </Popover>;
}

export const DatePicker = Object.assign(DatePickerField, { RangePicker, MultiplePicker });
