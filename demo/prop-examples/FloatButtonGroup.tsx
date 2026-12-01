import { useState } from 'react';
import { FloatButtonGroup, FloatButton } from '../../src/entries/float-button';

export function ShapeExample() {
  const choices = ['square', 'circle'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        shape{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <FloatButtonGroup inline trigger="click" shape={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}

export function TypeExample() {
  const choices = ['primary', 'default'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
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
      <FloatButtonGroup inline trigger="click" type={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}

export function TriggerExample() {
  const choices = ['hover', 'click'] as const;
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
      <FloatButtonGroup inline trigger={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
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
      <FloatButtonGroup inline trigger="click" onOpenChange={setShown} open={shown}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <FloatButtonGroup inline trigger="click" onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function IconExample() {
  return (
    <FloatButtonGroup inline trigger="click" icon="✦">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}

export function CloseIconExample() {
  return (
    <FloatButtonGroup inline trigger="click" closeIcon="×">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}

export function DescriptionExample() {
  return (
    <FloatButtonGroup inline trigger="click" description="Aurora Studio">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}

export function TooltipExample() {
  return (
    <FloatButtonGroup inline trigger="click" tooltip="Studio settings">
      <FloatButton icon="+" tooltip="Add" />
    </FloatButtonGroup>
  );
}

export function PlacementExample() {
  const choices = ['right', 'top', 'bottom', 'left'] as const;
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
      <FloatButtonGroup inline trigger="click" placement={choices[choice]}>
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}

export function InlineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        inline
      </label>
      <FloatButtonGroup inline={enabled} trigger="click">
        <FloatButton icon="+" tooltip="Add" />
      </FloatButtonGroup>
    </>
  );
}

export function ChildrenExample() {
  return (
    <FloatButtonGroup inline trigger="click">
      <strong>Aurora Studio</strong>
    </FloatButtonGroup>
  );
}
