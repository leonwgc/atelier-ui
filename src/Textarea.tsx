import { forwardRef, useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type TextareaHTMLAttributes } from 'react';
import './styles/theme.css';
import './styles/field.css';
import './styles/textarea.css';
import { assignRef, cx } from './utils';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  showCount?: boolean;
  autoSize?: boolean | { minRows?: number; maxRows?: number };
}

function resizeToContent(area: HTMLTextAreaElement, minRows: number, maxRows?: number) {
  const css = getComputedStyle(area);
  const line = parseFloat(css.lineHeight);
  const padding = parseFloat(css.paddingTop) + parseFloat(css.paddingBottom);
  const border = parseFloat(css.borderTopWidth) + parseFloat(css.borderBottomWidth);
  area.style.height = '0px';
  const content = Math.max(area.scrollHeight - padding, Math.max(1, minRows) * line);
  const limit = maxRows == null ? Infinity : Math.max(1, minRows, maxRows) * line;
  area.style.height = (Math.min(content, limit) + padding + border) + 'px';
  area.style.overflowY = content > limit ? 'auto' : 'hidden';
}

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, showCount, autoSize, className, id, onChange, ...props }, ref,
) {
  const generatedId = useId();
  const textareaId = id ?? `at-textarea-${generatedId}`;
  const descriptionId = error || hint ? `${textareaId}-description` : undefined;
  const countId = showCount ? `${textareaId}-count` : undefined;
  const describedBy = [props['aria-describedby'], descriptionId, countId].filter(Boolean).join(' ') || undefined;
  const areaRef = useRef<HTMLTextAreaElement | null>(null);
  const setRef = useCallback((area: HTMLTextAreaElement | null) => {
    areaRef.current = area;
    assignRef(ref, area);
  }, [ref]);
  const [length, setLength] = useState(() => String(props.value ?? props.defaultValue ?? '').length);
  const minRows = (typeof autoSize === 'object' && autoSize.minRows) || props.rows || 1;
  const maxRows = typeof autoSize === 'object' ? autoSize.maxRows : undefined;
  const autosizing = Boolean(autoSize);
  const sync = useCallback(() => {
    const area = areaRef.current;
    if (!area) return;
    if (showCount) setLength(area.value.length);
    if (autosizing) resizeToContent(area, minRows, maxRows);
  }, [showCount, autosizing, minRows, maxRows]);

  useBrowserLayoutEffect(() => {
    const area = areaRef.current;
    if (!area || !autosizing) return;
    const previousHeight = area.style.height;
    const previousOverflow = area.style.overflowY;
    let width = area.clientWidth;
    const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(() => {
      if (area.clientWidth !== width) {
        width = area.clientWidth;
        sync();
      }
    });
    observer?.observe(area);
    return () => {
      observer?.disconnect();
      area.style.height = previousHeight;
      area.style.overflowY = previousOverflow;
    };
  }, [autosizing, sync]);
  useBrowserLayoutEffect(sync, [sync, props.value, props.defaultValue, props.placeholder]);
  useEffect(() => {
    const form = areaRef.current?.form;
    if (!form || (!autosizing && !showCount)) return;
    let frame = 0;
    const reset = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(sync); };
    form.addEventListener('reset', reset);
    return () => { form.removeEventListener('reset', reset); cancelAnimationFrame(frame); };
  }, [autosizing, showCount, sync, props.form]);

  return (
    <span className={cx('at-field', className)}>
      {label && <label className="at-field__label" htmlFor={textareaId}>{label}</label>}
      <textarea {...props} id={textareaId} ref={setRef} className={cx('at-textarea', error && 'at-textarea--error', autosizing && 'at-textarea--auto')}
        onChange={event => { if (props.value == null) sync(); onChange?.(event); }}
        aria-invalid={error ? true : props['aria-invalid']} aria-describedby={describedBy} />
      {showCount && <span id={countId} className="at-field__count">{length}{props.maxLength != null && ` / ${props.maxLength}`}</span>}
      {error ? <span id={descriptionId} className="at-field__error" role="alert">{error}</span> : hint ? <span id={descriptionId} className="at-field__hint">{hint}</span> : null}
    </span>
  );
});
