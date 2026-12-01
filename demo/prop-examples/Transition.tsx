import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Transition } from '../../src/entries/transition';

export function ChildrenExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown}>
        <strong>Aurora Studio</strong>
      </Transition>
    </>
  );
}

export function InExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown}>Aurora Studio</Transition>
    </>
  );
}

export function TimeoutExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} timeout={900}>
        Aurora Studio
      </Transition>
    </>
  );
}

export function AppearExample() {
  const [shown, setShown] = useState(true);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        appear
      </Checkbox>
      <Transition in={shown} appear={enabled}>
        Aurora Studio
      </Transition>
    </>
  );
}

export function MountOnEnterExample() {
  const [shown, setShown] = useState(false);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        mountOnEnter
      </Checkbox>
      <Transition in={shown} mountOnEnter={enabled}>
        Aurora Studio
      </Transition>
    </>
  );
}

export function UnmountOnExitExample() {
  const [shown, setShown] = useState(true);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        unmountOnExit
      </Checkbox>
      <Transition in={shown} unmountOnExit={enabled}>
        Aurora Studio
      </Transition>
    </>
  );
}

export function AnimationExample() {
  const [shown, setShown] = useState(true);
  const choices = ['slide-up', 'none', 'fade', 'collapse'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Select
        className="prop-demo__choice"
        label="animation"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Transition in={shown} animation={choices[choice]}>
        Aurora Studio
      </Transition>
    </>
  );
}

export function ClassNamesExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Transition in={shown} classNames={{ entered: 'studio-accent' }}>
        Aurora Studio
      </Transition>
    </>
  );
}

export function ExitExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} exit={<em>Closing…</em>}>
        Aurora Studio
      </Transition>
    </>
  );
}

export function OnEnterExample() {
  const [shown, setShown] = useState(true);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} onEnter={() => setResult('onEnter')}>
        Aurora Studio
      </Transition>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnEnteredExample() {
  const [shown, setShown] = useState(true);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} onEntered={() => setResult('onEntered')}>
        Aurora Studio
      </Transition>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnExitExample() {
  const [shown, setShown] = useState(true);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} onExit={() => setResult('onExit')}>
        Aurora Studio
      </Transition>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnExitedExample() {
  const [shown, setShown] = useState(true);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <Transition in={shown} onExited={() => setResult('onExited')}>
        Aurora Studio
      </Transition>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function ChildrenClassNameExample() {
  const [shown, setShown] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Toggle
      </Button>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Transition in={shown} childrenClassName="studio-accent">
        Aurora Studio
      </Transition>
    </>
  );
}
