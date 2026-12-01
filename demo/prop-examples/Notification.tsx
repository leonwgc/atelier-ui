import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Notification } from '../../src/entries/notification';

export function TitleExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      {visible && <Notification title="Project settings" onClose={() => setVisible(false)} />}
    </>
  );
}

export function DescriptionExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      {visible && (
        <Notification title="Project saved" onClose={() => setVisible(false)} description="Aurora Studio" />
      )}
    </>
  );
}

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
      {visible && (
        <Notification title="Project saved" onClose={() => setVisible(false)} type={choices[choice]} />
      )}
    </>
  );
}

export function PlacementExample() {
  const [visible, setVisible] = useState(false);
  const choices = ['bottom-left', 'top-right', 'bottom-right', 'top-left'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </Button>
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      {visible && (
        <Notification title="Project saved" onClose={() => setVisible(false)} placement={choices[choice]} />
      )}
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
      {visible && (
        <Notification
          title="Project saved"
          onClose={() => {
            setVisible(false);
            setResult('onClose');
          }}
        />
      )}
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
