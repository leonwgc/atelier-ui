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
