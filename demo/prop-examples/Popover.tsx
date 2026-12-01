import { useState } from 'react';
import { Popover } from '../../src/entries/popover';

export function ContentExample() {
  return (
    <Popover content={<strong>Aurora · Members</strong>}>
      <button type="button">Studio</button>
    </Popover>
  );
}

export function TitleExample() {
  return (
    <Popover content="Aurora Studio" title="Project settings">
      <button type="button">Studio</button>
    </Popover>
  );
}

export function ArrowExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        arrow
      </label>
      <Popover content="Aurora Studio" arrow={enabled}>
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Popover content="Aurora Studio">
      <strong>Aurora Studio</strong>
    </Popover>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popover content="Aurora Studio" className="studio-accent">
        <button type="button">Studio</button>
      </Popover>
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
      <Popover content="Aurora Studio" trigger={choices[choice]}>
        <button type="button">Studio</button>
      </Popover>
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
      <Popover content="Aurora Studio" placement={choices[choice]}>
        <button type="button">Studio</button>
      </Popover>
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
      <Popover content="Aurora Studio" onOpenChange={setShown} open={shown}>
        <button type="button">Studio</button>
      </Popover>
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
      <Popover content="Aurora Studio" defaultOpen={enabled}>
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popover content="Aurora Studio" onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <button type="button">Studio</button>
      </Popover>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function MouseEnterDelayExample() {
  return (
    <Popover content="Aurora Studio" trigger="hover" mouseEnterDelay={650}>
      <button type="button">Studio</button>
    </Popover>
  );
}

export function MouseLeaveDelayExample() {
  return (
    <Popover content="Aurora Studio" trigger="hover" mouseLeaveDelay={900}>
      <button type="button">Studio</button>
    </Popover>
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
      <Popover content="Aurora Studio" disabled={enabled}>
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}

export function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popover content="Aurora Studio" overlayClassName="studio-popup">
        <button type="button">Studio</button>
      </Popover>
    </>
  );
}

export function OverlayStyleExample() {
  return (
    <Popover content="Aurora Studio" overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <button type="button">Studio</button>
    </Popover>
  );
}
