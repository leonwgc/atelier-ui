import { forwardRef } from 'react';
import { Input, type InputProps } from './Input';
import { Eye } from './internal/icons';
import { useLocale } from './locale';
import { useControllableState } from './utils';
import './styles/input-password.css';

export interface InputPasswordProps extends Omit<InputProps, 'type'> {
  visible?: boolean;
  defaultVisible?: boolean;
  onVisibleChange?: (visible: boolean) => void;
}

export const InputPassword = forwardRef<HTMLInputElement, InputPasswordProps>(function InputPassword(
  { visible, defaultVisible = false, onVisibleChange, disabled, suffix, ...props }, ref,
) {
  const { t } = useLocale();
  const [shown, setShown] = useControllableState(visible, defaultVisible, onVisibleChange);
  return <Input {...props} ref={ref} type={shown ? 'text' : 'password'} disabled={disabled} suffix={<>
    {suffix}
    <button type="button" className="at-input-password__toggle" disabled={disabled}
      aria-label={t('input.showPassword')} aria-pressed={shown}
      onMouseDown={event => event.preventDefault()} onClick={() => setShown(!shown)}>
      <Eye crossed={shown} />
    </button>
  </>} />;
});
