import { useState } from 'react';
import { FloatButton } from '../../src/entries/float-button';

export function IconExample() {
  return <FloatButton inline tooltip="Studio" icon="✦" />;
}

export function DescriptionExample() {
  return <FloatButton inline tooltip="Studio" description="Aurora Studio" />;
}

export function ShapeExample() {
  const choices = ['square', 'circle'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        shape{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <FloatButton inline tooltip="Studio" shape={choices[choice]} />
    </>
  );
}

export function TypeExample() {
  const choices = ['primary', 'default'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        type{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <FloatButton inline tooltip="Studio" type={choices[choice]} />
    </>
  );
}

export function HtmlTypeExample() {
  const choices = ['reset', 'submit', 'button'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        htmlType{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <form>
        <input aria-label="Studio" defaultValue="Aurora" />
        <FloatButton inline tooltip="Studio" description="Reset" htmlType={choices[choice]} />
      </form>
    </>
  );
}

export function TooltipExample() {
  return <FloatButton inline tooltip="Studio settings" />;
}

export function HrefExample() {
  return <FloatButton inline tooltip="Studio" href="https://example.com/" />;
}

export function TargetExample() {
  return <FloatButton inline tooltip="Studio" href="https://example.com/" target="_blank" />;
}

export function BadgeExample() {
  return <FloatButton inline tooltip="Studio" badge={{ count: 3 }} />;
}

export function InlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        inline
      </label>
      <FloatButton inline={enabled} tooltip="Studio" />
    </>
  );
}

export function OnClickExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <FloatButton inline tooltip="Studio" onClick={() => setResult('onClick')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
