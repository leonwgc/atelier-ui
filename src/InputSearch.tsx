import { forwardRef, useCallback, useRef } from 'react';
import { Input, type InputProps } from './Input';
import { Search } from './internal/icons';
import { useLocale } from './locale';
import { assignRef } from './utils';
import './styles/input-search.css';

export interface InputSearchProps extends Omit<InputProps, 'type'> {
  onSearch?: (query: string) => void;
  buttonLabel?: string;
  loading?: boolean;
}

export const InputSearch = forwardRef<HTMLInputElement, InputSearchProps>(function InputSearch(
  { onSearch, buttonLabel, loading = false, disabled, onKeyDown, suffix, ...props }, ref,
) {
  const { t } = useLocale();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const setRef = useCallback((input: HTMLInputElement | null) => {
    inputRef.current = input;
    assignRef(ref, input);
  }, [ref]);

  const action = (
    <button type="button" className="at-input-search__action" disabled={disabled || loading}
      aria-busy={loading || undefined} aria-label={buttonLabel || t('input.search')}
      onClick={() => onSearch?.(inputRef.current?.value ?? '')}>
      {loading ? t('common.loading') : buttonLabel || <Search />}
    </button>
  );
  return <Input {...props} ref={setRef} type="search" disabled={disabled} suffix={<>{suffix}{action}</>}
    onKeyDown={event => {
      onKeyDown?.(event);
      if (event.key !== 'Enter' || event.defaultPrevented || event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
      event.preventDefault();
      if (!loading && !disabled) onSearch?.(event.currentTarget.value);
    }} />;
});
