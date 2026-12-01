import { useState } from 'react';
import { Notification } from '../../src/entries/notification';

export function TitleExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      {visible && <Notification title="Project settings" onClose={() => setVisible(false)} />}
    </>
  );
}

export function DescriptionExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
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
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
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
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      <label>
        placement{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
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
