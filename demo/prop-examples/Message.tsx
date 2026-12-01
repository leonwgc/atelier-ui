import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Message } from '../../src/entries/message';

export function TypeExample() {
  const [visible, setVisible] = useState(false);
  const choices = ['success', 'error', 'warning', 'info'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      {visible && <Message content="Saved" onClose={() => setVisible(false)} type={choices[choice]} />}
    </>
  );
}

export function ContentExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      {visible && <Message content="Studio updated" onClose={() => setVisible(false)} />}
    </>
  );
}

export function DurationExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      {visible && <Message content="Saved" onClose={() => setVisible(false)} duration={1500} />}
    </>
  );
}

export function OnCloseExample() {
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      {visible && <Message content="Saved" onClose={() => setResult('onClose')} />}
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
