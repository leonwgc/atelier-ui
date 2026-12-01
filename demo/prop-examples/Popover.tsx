import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Popover } from '../../src/entries/popover';

export function ContentExample() {
  return (
    <Popover content={<strong>Aurora · Members</strong>}>
      <Button type="button">Studio</Button>
    </Popover>
  );
}

export function TitleExample() {
  return (
    <Popover content="Aurora Studio" title="Project settings">
      <Button type="button">Studio</Button>
    </Popover>
  );
}

export function ArrowExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        arrow
      </Checkbox>
      <Popover content="Aurora Studio" arrow={enabled}>
        <Button type="button">Studio</Button>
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
        <Button type="button">Studio</Button>
      </Popover>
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
      <Popover content="Aurora Studio" trigger={choices[choice]}>
        <Button type="button">Studio</Button>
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
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Popover content="Aurora Studio" placement={choices[choice]}>
        <Button type="button">Studio</Button>
      </Popover>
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
      <Popover content="Aurora Studio" onOpenChange={setShown} open={shown}>
        <Button type="button">Studio</Button>
      </Popover>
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
      <Popover content="Aurora Studio" defaultOpen={enabled}>
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popover content="Aurora Studio" onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <Button type="button">Studio</Button>
      </Popover>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function MouseEnterDelayExample() {
  return (
    <Popover content="Aurora Studio" trigger="hover" mouseEnterDelay={650}>
      <Button type="button">Studio</Button>
    </Popover>
  );
}

export function MouseLeaveDelayExample() {
  return (
    <Popover content="Aurora Studio" trigger="hover" mouseLeaveDelay={900}>
      <Button type="button">Studio</Button>
    </Popover>
  );
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Popover content="Aurora Studio" disabled={enabled}>
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}

export function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popover content="Aurora Studio" overlayClassName="studio-popup">
        <Button type="button">Studio</Button>
      </Popover>
    </>
  );
}

export function OverlayStyleExample() {
  return (
    <Popover content="Aurora Studio" overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <Button type="button">Studio</Button>
    </Popover>
  );
}
