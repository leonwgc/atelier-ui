import { useState } from 'react';
import { Dropdown } from '../../src/entries/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export function ItemsExample() {
  return (
    <Dropdown items={[...items, { key: 'closed', label: 'Archive', disabled: true }]}>
      <button type="button">Studio</button>
    </Dropdown>
  );
}

export function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Dropdown items={items} onSelect={(key) => setResult(key)}>
        <button type="button">Studio</button>
      </Dropdown>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function ShowArrowExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showArrow
      </label>
      <Dropdown items={items} showArrow={enabled}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}

export function MatchTriggerWidthExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        matchTriggerWidth
      </label>
      <Dropdown items={items} matchTriggerWidth={enabled}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}

export function MenuClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} menuClassName="studio-popup">
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Dropdown items={items}>
      <strong>Aurora Studio</strong>
    </Dropdown>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} className="studio-accent">
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}

export function TriggerExample() {
  const choices = ['hover', 'click', 'focus', 'contextMenu'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        trigger{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Dropdown items={items} trigger={choices[choice]}>
        <button type="button">Studio</button>
      </Dropdown>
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
      <Dropdown items={items} placement={choices[choice]}>
        <button type="button">Studio</button>
      </Dropdown>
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
      <Dropdown items={items} onOpenChange={setShown} open={shown}>
        <button type="button">Studio</button>
      </Dropdown>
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
      <Dropdown items={items} defaultOpen={enabled}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Dropdown items={items} onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <button type="button">Studio</button>
      </Dropdown>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function MouseEnterDelayExample() {
  return (
    <Dropdown items={items} trigger="hover" mouseEnterDelay={650}>
      <button type="button">Studio</button>
    </Dropdown>
  );
}

export function MouseLeaveDelayExample() {
  return (
    <Dropdown items={items} trigger="hover" mouseLeaveDelay={900}>
      <button type="button">Studio</button>
    </Dropdown>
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
      <Dropdown items={items} disabled={enabled}>
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}

export function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} overlayClassName="studio-popup">
        <button type="button">Studio</button>
      </Dropdown>
    </>
  );
}

export function OverlayStyleExample() {
  return (
    <Dropdown items={items} overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <button type="button">Studio</button>
    </Dropdown>
  );
}
