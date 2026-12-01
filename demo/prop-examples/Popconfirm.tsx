import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Popconfirm } from '../../src/entries/popconfirm';

export function TitleExample() {
  return (
    <Popconfirm title="Project settings">
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}

export function DescriptionExample() {
  return (
    <Popconfirm title="Remove Aurora?" description="Aurora Studio">
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}

export function IconExample() {
  return (
    <Popconfirm title="Remove Aurora?" icon="✦">
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}

export function OnConfirmExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popconfirm title="Remove Aurora?" onConfirm={() => setResult('onConfirm')}>
        <Button type="button">Studio</Button>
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
        <Button type="button">Studio</Button>
      </Popconfirm>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OkTextExample() {
  return (
    <Popconfirm title="Remove Aurora?" okText="Publish">
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}

export function CancelTextExample() {
  return (
    <Popconfirm title="Remove Aurora?" cancelText="Keep draft">
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}

export function OkTypeExample() {
  const choices = ['danger', 'primary'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="okType"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Popconfirm title="Remove Aurora?" okType={choices[choice]}>
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}

export function ShowCancelExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showCancel
      </Checkbox>
      <Popconfirm title="Remove Aurora?" showCancel={enabled}>
        <Button type="button">Studio</Button>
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
      <Button type="button">Studio</Button>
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
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Popconfirm title="Remove Aurora?" disabled={enabled}>
        <Button type="button">Studio</Button>
      </Popconfirm>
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
      <Popconfirm title="Remove Aurora?" onOpenChange={setShown} open={shown}>
        <Button type="button">Studio</Button>
      </Popconfirm>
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
      <Popconfirm title="Remove Aurora?" defaultOpen={enabled}>
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Popconfirm title="Remove Aurora?" onOpenChange={(value) => setResult(JSON.stringify(value))}>
        <Button type="button">Studio</Button>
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
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Popconfirm title="Remove Aurora?" placement={choices[choice]}>
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}

export function MouseEnterDelayExample() {
  return (
    <Popconfirm title="Remove Aurora?" mouseEnterDelay={650}>
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}

export function MouseLeaveDelayExample() {
  return (
    <Popconfirm title="Remove Aurora?" mouseLeaveDelay={900}>
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}

export function OverlayClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Popconfirm title="Remove Aurora?" overlayClassName="studio-popup">
        <Button type="button">Studio</Button>
      </Popconfirm>
    </>
  );
}

export function OverlayStyleExample() {
  return (
    <Popconfirm title="Remove Aurora?" overlayStyle={{ border: '2px solid rebeccapurple' }}>
      <Button type="button">Studio</Button>
    </Popconfirm>
  );
}
