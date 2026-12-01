import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { FloatButtonGroup, FloatButton } from '../../src/entries/float-button';

export function ShapeExample() {
  const choices = ['square', 'circle'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="shape"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
      <Select
        className="prop-demo__choice"
        label="trigger"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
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
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        inline
      </Checkbox>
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
