import { useState } from 'react';
import { Popconfirm } from '../../src/entries/popconfirm';

export function TitleExample() {
  return (
    <Popconfirm title="Project settings">
      <button type="button">Studio</button>
    </Popconfirm>
  );
}

export function DescriptionExample() {
  return (
    <Popconfirm title="Remove Aurora?" description="Aurora Studio">
      <button type="button">Studio</button>
    </Popconfirm>
  );
}

export function IconExample() {
  return (
    <Popconfirm title="Remove Aurora?" icon="✦">
      <button type="button">Studio</button>
    </Popconfirm>
  );
}

export function OnConfirmExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popconfirm title="Remove Aurora?" onConfirm={() => setResult('onConfirm')}>
        <button type="button">Studio</button>
      </Popconfirm>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnCancelExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popconfirm title="Remove Aurora?" onCancel={() => setResult('onCancel')}>
        <button type="button">Studio</button>
      </Popconfirm>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OkTextExample() {
  return (
    <Popconfirm title="Remove Aurora?" okText="Publish">
      <button type="button">Studio</button>
    </Popconfirm>
  );
}

export function CancelTextExample() {
  return (
    <Popconfirm title="Remove Aurora?" cancelText="Keep draft">
      <button type="button">Studio</button>
    </Popconfirm>
  );
}

export function OkTypeExample() {
  const choices = ['danger', 'primary'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        okType{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Popconfirm title="Remove Aurora?" okType={choices[choice]}>
        <button type="button">Studio</button>
      </Popconfirm>
    </>
  );
}

export function ShowCancelExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showCancel
      </label>
      <Popconfirm title="Remove Aurora?" showCancel={enabled}>
        <button type="button">Studio</button>
      </Popconfirm>
    </>
  );
}

export function ErrorTextExample() {
  return (
    <Popconfirm
      title="Remove Aurora?"
      onConfirm={async () => {
        throw new Error('Offline');
      }}
      errorText="Please retry"
    >
      <button type="button">Studio</button>
    </Popconfirm>
  );
}

export function ChildrenExample() {
  return (
    <Popconfirm title="Remove Aurora?">
      <strong>Aurora Studio</strong>
    </Popconfirm>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popconfirm title="Remove Aurora?" className="studio-accent">
        <button type="button">Studio</button>
      </Popconfirm>
    </>
  );
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <Popconfirm title="Remove Aurora?" disabled={enabled}>
        <button type="button">Studio</button>
      </Popconfirm>
    </>
  );
}

export function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <Popconfirm title="Remove Aurora?" onOpenChange={setShown} open={shown}>
        <button type="button">Studio</button>
      </Popconfirm>
    </>
  );
}

export function DefaultOpenExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        defaultOpen
      </label>
      <Popconfirm title="Remove Aurora?" defaultOpen={enabled}>
        <button type="button">Studio</button>
      </Popconfirm>
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popconfirm title="Remove Aurora?" onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <button type="button">Studio</button>
      </Popconfirm>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function PlacementExample() {
  const choices = [
    'top',
    'bottom',
    'left',
    'right',
    'bottom-start',
    'bottom-end',
    'top-start',
    'top-end',
    'right-start',
    'right-end',
    'left-start',
    'left-end',
  ] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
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
      <Popconfirm title="Remove Aurora?" placement={choices[choice]}>
        <button type="button">Studio</button>
      </Popconfirm>
    </>
  );
}

export function MouseEnterDelayExample() {
  return (
    <Popconfirm title="Remove Aurora?" mouseEnterDelay={650}>
      <button type="button">Studio</button>
    </Popconfirm>
  );
}

export function MouseLeaveDelayExample() {
  return (
    <Popconfirm title="Remove Aurora?" mouseLeaveDelay={900}>
      <button type="button">Studio</button>
    </Popconfirm>
  );
}

export function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popconfirm title="Remove Aurora?" overlayClassName="studio-popup">
        <button type="button">Studio</button>
      </Popconfirm>
    </>
  );
}

export function OverlayStyleExample() {
  return (
    <Popconfirm title="Remove Aurora?" overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <button type="button">Studio</button>
    </Popconfirm>
  );
}
