import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Slider } from '../../src/entries/slider';

export function ValueExample() {
  const [value, setValue] = useState(75);
  return <Slider label="Volume" onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <Slider defaultValue={75} label="Volume" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Slider defaultValue={35} label="Volume" onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnChangeCompleteExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Slider
        defaultValue={35}
        label="Volume"
        onChangeComplete={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function MinExample() {
  return <Slider defaultValue={35} label="Volume" min={5} />;
}

export function MaxExample() {
  return <Slider defaultValue={35} label="Volume" max={50} />;
}

export function StepExample() {
  return <Slider defaultValue={35} label="Volume" step={5} />;
}

export function RangeExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        range
      </Checkbox>
      <Slider defaultValue={[20, 65]} label="Volume" range={enabled} />
    </>
  );
}

export function MarksExample() {
  return <Slider defaultValue={35} label="Volume" marks={{ 0: 'Min', 50: '50%', 100: 'Max' }} />;
}

export function TooltipExample() {
  const choices = ['always', 'auto', 'none'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="tooltip"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Slider defaultValue={35} label="Volume" tooltip={choices[choice]} />
    </>
  );
}

export function TooltipFormatterExample() {
  return <Slider defaultValue={35} label="Volume" tooltipFormatter={(value) => `${value}%`} />;
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Slider defaultValue={35} label="Volume" disabled={enabled} />
    </>
  );
}

export function VerticalExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        vertical
      </Checkbox>
      <Slider defaultValue={35} label="Volume" vertical={enabled} />
    </>
  );
}

export function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Slider defaultValue={35} label="Volume" size={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <Slider defaultValue={35} label="Workspace" />;
}

export function ShowValueExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showValue
      </Checkbox>
      <Slider defaultValue={35} label="Volume" showValue={enabled} />
    </>
  );
}

export function IncludedExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        included
      </Checkbox>
      <Slider defaultValue={35} label="Volume" included={enabled} />
    </>
  );
}
