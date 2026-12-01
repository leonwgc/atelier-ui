import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Drawer } from '../../src/entries/drawer';

export function OpenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
  const choices = ['left', 'right', 'top', 'bottom'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        maskClosable
      </Checkbox>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        closeOnEscape
      </Checkbox>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Drawer title="Projects" open={open} onClose={() => setOpen(false)}>
        <strong>Aurora Studio</strong>
      </Drawer>
    </>
  );
}

export function HeightExample() {
  const [open, setOpen] = useState(false);
  return <>
    <Button onClick={() => setOpen(true)}>Review details</Button>
    <Drawer title="Review" placement="bottom" height={240} open={open} onClose={() => setOpen(false)}>Project details</Drawer>
  </>;
}
