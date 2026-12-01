import { useLocale } from './locale';
import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import './styles/theme.css';
import './styles/field.css';
import './styles/input.css';
import { cx, type Size } from './utils';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  size?: Size;
  label?: string;
  hint?: string;
  error?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  clearable?: boolean;
  showCount?: boolean;
  variant?: 'outlined' | 'filled' | 'borderless' | 'underlined';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'md', label, hint, error, prefix, suffix, clearable, showCount, variant = 'outlined', value, defaultValue, onChange, disabled, className, id, ...props },
  ref,
) {
  const { t } = useLocale();

  const generatedId = useId();
  const inputId = id ?? `at-input-${generatedId}`;
  const descriptionId = error || hint ? `${inputId}-description` : undefined;
  const describedBy = [props['aria-describedby'], descriptionId, showCount && `${inputId}-count`].filter(Boolean).join(' ') || undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(String(defaultValue ?? ''));
  const currentValue = value == null ? uncontrolledValue : String(value);
  const hasValue = currentValue.length > 0;
  return (
    <div className={cx('at-field', className)}>
      {label && <label className="at-field__label" htmlFor={inputId}>{label}</label>}
      <div className={cx('at-input-wrap', `at-input-wrap--${size}`, `at-input-wrap--${variant}`, error && 'at-input-wrap--error', disabled && 'at-input-wrap--disabled')}>
        {prefix && <span className="at-input-wrap__adornment">{prefix}</span>}
        <input {...props} id={inputId} ref={ref} className="at-input" value={currentValue} onChange={(event) => { if (value == null) setUncontrolledValue(event.target.value); onChange?.(event); }} disabled={disabled} aria-invalid={Boolean(error) || undefined} aria-describedby={describedBy} />
        {clearable && hasValue && !disabled && (
          <button type="button" className="at-input-wrap__clear" aria-label={t('common.clearInput')} onClick={() => { if (value == null) setUncontrolledValue(''); onChange?.({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>); }}>
            ×
          </button>
        )}
        {showCount && <span id={`${inputId}-count`} className="at-field__count">{currentValue.length}{props.maxLength != null && ` / ${props.maxLength}`}</span>}
        {suffix && <span className="at-input-wrap__adornment">{suffix}</span>}
      </div>
      {error ? <span id={descriptionId} className="at-field__error" role="alert">{error}</span> : hint ? <span id={descriptionId} className="at-field__hint">{hint}</span> : null}
    </div>
  );
});
