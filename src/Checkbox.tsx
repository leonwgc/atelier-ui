import { forwardRef, useCallback, useState, type AriaAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import './styles/theme.css';
import './styles/checkbox.css';
import { assignRef, cx } from './utils';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  children?: ReactNode;
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ children, className, indeterminate = false, onChange, ...props }, ref) {
  const setRef = useCallback((input: HTMLInputElement | null) => {
    if (input) input.indeterminate = indeterminate;
    assignRef(ref, input);
  }, [ref, indeterminate]);
  return <label className={cx('at-check', className)}>
    <input {...props} ref={setRef} type="checkbox" className="at-check__input" onChange={event => {
      // Native activation clears the mixed state before firing change.
      if (indeterminate) event.currentTarget.indeterminate = true;
      onChange?.(event);
    }} />
    <span className="at-check__box" aria-hidden="true">✓</span>
    {children && <span>{children}</span>}
  </label>;
});

export interface CheckboxOption { label: ReactNode; value: string; disabled?: boolean }
export interface CheckboxGroupProps extends Pick<AriaAttributes, 'aria-label' | 'aria-labelledby'> {
  name?: string;
  options: CheckboxOption[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  disabled?: boolean;
  className?: string;
}

export function CheckboxGroup({ options, value, defaultValue = [], onChange, name, disabled, className, ...aria }: CheckboxGroupProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const selected = value ?? uncontrolledValue;
  return <div className={cx('at-choice-group', className)} role="group" {...aria}>{options.map((option) => <Checkbox key={option.value} name={name} value={option.value} checked={selected.includes(option.value)} disabled={disabled || option.disabled} onChange={(event) => {
    const next = event.target.checked ? [...selected, option.value] : selected.filter((item) => item !== option.value);
    if (value == null) setUncontrolledValue(next);
    onChange?.(next);
  }}>{option.label}</Checkbox>)}</div>;
}
