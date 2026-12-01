import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Input } from '../../src/entries/input';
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
      <Select
        className="prop-demo__choice"
        label="shape"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <FloatButton inline tooltip="Studio" shape={choices[choice]} />
    </>
  );
}

export function TypeExample() {
  const choices = ['primary', 'default'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <FloatButton inline tooltip="Studio" type={choices[choice]} />
    </>
  );
}

export function HtmlTypeExample() {
  const [studio, setStudio] = useState('Aurora');
  const choices = ['reset', 'submit', 'button'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="htmlType"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <form onReset={() => setStudio('Aurora')} onSubmit={event => event.preventDefault()}>
        <Input label="Studio" value={studio} onChange={event => setStudio(event.target.value)} />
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        inline
      </Checkbox>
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
