import { useState } from 'react';
import { Drawer } from '../../src/entries/drawer';

export function OpenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)}>
        Aurora Studio
      </Drawer>
    </>
  );
}

export function TitleExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Drawer title="Project settings" open={open} onClose={() => setOpen(false)}>
        Aurora Studio
      </Drawer>
    </>
  );
}

export function OnCloseExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Drawer
        title="Projects"
        open={open}
        onClose={() => {
          setOpen(false);
          setResult('onClose');
        }}
      >
        Aurora Studio
      </Drawer>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function PlacementExample() {
  const [open, setOpen] = useState(false);
  const choices = ['left', 'right'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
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
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} placement={choices[choice]}>
        Aurora Studio
      </Drawer>
    </>
  );
}

export function WidthExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} width={320}>
        Aurora Studio
      </Drawer>
    </>
  );
}

export function MaskClosableExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        maskClosable
      </label>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} maskClosable={enabled}>
        Aurora Studio
      </Drawer>
    </>
  );
}

export function CloseOnEscapeExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        closeOnEscape
      </label>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)} closeOnEscape={enabled}>
        Aurora Studio
      </Drawer>
    </>
  );
}

export function ChildrenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)}>
        <strong>Aurora Studio</strong>
      </Drawer>
    </>
  );
}
