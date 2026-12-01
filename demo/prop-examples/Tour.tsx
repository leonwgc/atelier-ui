import { useState, useRef } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Tour } from '../../src/entries/tour';

const steps = [
  { title: 'Studio', description: 'Aurora' },
  { title: 'Members', description: 'Luna · Alex' },
];

export function StepsExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={[...steps, { title: 'Publish', description: 'Ready to share' }]}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
      />
    </>
  );
}

export function OpenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour steps={steps} open={open} onClose={() => setOpen(false)} onFinish={() => setOpen(false)} />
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
      <Tour
        steps={steps}
        open={open}
        onClose={() => {
          setOpen(false);
          setResult('onClose');
        }}
        onFinish={() => setOpen(false)}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnFinishExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => {
          setOpen(false);
          setResult('onFinish');
        }}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function CurrentExample() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(1);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        onChange={setValue}
        current={value}
      />
    </>
  );
}

export function DefaultCurrentExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        defaultCurrent={1}
      />
    </>
  );
}

export function OnChangeExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        onChange={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function MaskExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        mask
      </Checkbox>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        mask={enabled}
      />
    </>
  );
}

export function TypeExample() {
  const [open, setOpen] = useState(false);
  const choices = ['primary', 'default'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        type={choices[choice]}
      />
    </>
  );
}

export function ArrowExample() {
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Button type="button" ref={target}>
        Studio
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        arrow
      </Checkbox>
      <Tour
        steps={[{ title: 'Studio', target }]}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        arrow={enabled}
      />
    </>
  );
}

export function GapExample() {
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Button type="button" ref={target}>
        Studio
      </Button>
      <Tour
        steps={[{ title: 'Studio', target }]}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        gap={16}
      />
    </>
  );
}

export function RadiusExample() {
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Button type="button" ref={target}>
        Studio
      </Button>
      <Tour
        steps={[{ title: 'Studio', target }]}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        radius={16}
      />
    </>
  );
}

export function ClosableExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        closable
      </Checkbox>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        closable={enabled}
      />
    </>
  );
}

export function IndicatorsRenderExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        indicatorsRender={(index, total) => (
          <b>
            {index + 1} / {total}
          </b>
        )}
      />
    </>
  );
}

export function ZIndexExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        zIndex={1400}
      />
    </>
  );
}

export function ScrollIntoViewOptionsExample() {
  const [open, setOpen] = useState(false);
  const target = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Button type="button" ref={target}>
        Studio
      </Button>
      <Tour
        steps={[{ title: 'Studio', target }]}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        scrollIntoViewOptions={{ block: 'center' }}
      />
    </>
  );
}

export function ClassNameExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Tour
        steps={steps}
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        className="studio-accent"
      />
    </>
  );
}
