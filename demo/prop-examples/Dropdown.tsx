import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Dropdown } from '../../src/entries/dropdown';

const items = [
  { key: 'aurora', label: 'Aurora' },
  { key: 'orion', label: 'Orion' },
];

export function ItemsExample() {
  return (
    <Dropdown items={[...items, { key: 'closed', label: 'Archive', disabled: true }]}>
      <Button type="button">Studio</Button>
    </Dropdown>
  );
}

export function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Dropdown items={items} onSelect={(key) => setResult(key)}>
        <Button type="button">Studio</Button>
      </Dropdown>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function ShowArrowExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showArrow
      </Checkbox>
      <Dropdown items={items} showArrow={enabled}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}

export function MatchTriggerWidthExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        matchTriggerWidth
      </Checkbox>
      <Dropdown items={items} matchTriggerWidth={enabled}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}

export function MenuClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} menuClassName="studio-popup">
        <Button type="button">Studio</Button>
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
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}

export function TriggerExample() {
  const choices = ['hover', 'click', 'focus', 'contextMenu'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="trigger"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Dropdown items={items} trigger={choices[choice]}>
        <Button type="button">Studio</Button>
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
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Dropdown items={items} placement={choices[choice]}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}

export function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <Dropdown items={items} onOpenChange={setShown} open={shown}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}

export function DefaultOpenExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        defaultOpen
      </Checkbox>
      <Dropdown items={items} defaultOpen={enabled}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Dropdown items={items} onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <Button type="button">Studio</Button>
      </Dropdown>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function MouseEnterDelayExample() {
  return (
    <Dropdown items={items} trigger="hover" mouseEnterDelay={650}>
      <Button type="button">Studio</Button>
    </Dropdown>
  );
}

export function MouseLeaveDelayExample() {
  return (
    <Dropdown items={items} trigger="hover" mouseLeaveDelay={900}>
      <Button type="button">Studio</Button>
    </Dropdown>
  );
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Dropdown items={items} disabled={enabled}>
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}

export function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Dropdown items={items} overlayClassName="studio-popup">
        <Button type="button">Studio</Button>
      </Dropdown>
    </>
  );
}

export function OverlayStyleExample() {
  return (
    <Dropdown items={items} overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <Button type="button">Studio</Button>
    </Dropdown>
  );
}
