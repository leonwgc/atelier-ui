import { Select } from '../../src/entries/select';
import { useState } from 'react';
import { InputPassword } from '../../src/entries/input-password';

export function VisibleExample() {
  const [visible, setVisible] = useState(false);
  return <InputPassword label="Password" defaultValue="example" visible={visible} onVisibleChange={setVisible} />;
}

export function DefaultVisibleExample() {
  return <InputPassword label="Password" defaultValue="example" defaultVisible />;
}

export function OnVisibleChangeExample() {
  const [visible, setVisible] = useState(false);
  return <>
    <InputPassword label="Password" onVisibleChange={setVisible} />
    <output aria-live="polite">{visible ? 'Visible' : 'Hidden'}</output>
  </>;
}

export function VariantExample() {
  const choices = ["outlined", "filled", "borderless", "underlined"] as const;
  const [index, setIndex] = useState(0);
  return <>
    <Select label="variant" className="prop-demo__choice" size="sm"
      options={choices.map((item, i) => ({ value: String(i), label: item }))}
      value={String(index)} onChange={value => setIndex(Number(value))} />
    <InputPassword label="Access code" variant={choices[index]} />
  </>;
}

export function ShowCountExample() {
  return <InputPassword label="Access code" showCount maxLength={32} />;
}
