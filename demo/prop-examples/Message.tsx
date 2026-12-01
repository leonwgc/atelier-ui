import { useState } from 'react';
import { Message } from '../../src/entries/message';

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
      {visible && <Message content="Saved" onClose={() => setVisible(false)} type={choices[choice]} />}
    </>
  );
}

export function ContentExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      {visible && <Message content="Studio updated" onClose={() => setVisible(false)} />}
    </>
  );
}

export function DurationExample() {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setVisible((current) => !current)}>
        Preview
      </button>
      {visible && <Message content="Saved" onClose={() => setVisible(false)} duration={1500} />}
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
      {visible && <Message content="Saved" onClose={() => setResult('onClose')} />}
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
