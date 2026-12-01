import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Cascader } from '../../src/entries/cascader';

const branches = [
  {
    value: 'studio',
    label: 'Studio',
    children: [
      { value: 'aurora', label: 'Aurora' },
      { value: 'orion', label: 'Orion' },
    ],
  },
];

export function OptionsExample() {
  return <Cascader options={[...branches, { value: 'design', label: 'Design' }]} />;
}

export function ValueExample() {
  const [value, setValue] = useState(['studio', 'orion']);
  return <Cascader options={branches} onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <Cascader options={branches} defaultValue={['studio', 'orion']} />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Cascader options={branches} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function PlaceholderExample() {
  return <Cascader options={branches} placeholder="Aurora Studio" />;
}

export function ExpandTriggerExample() {
  const choices = ['hover', 'click'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="expandTrigger"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Cascader options={branches} expandTrigger={choices[choice]} />
    </>
  );
}

export function ChangeOnSelectExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        changeOnSelect
      </Checkbox>
      <Cascader options={branches} changeOnSelect={enabled} />
    </>
  );
}

export function ShowSearchExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showSearch
      </Checkbox>
      <Cascader options={branches} showSearch={enabled} />
    </>
  );
}

export function DisplayRenderExample() {
  return <Cascader options={branches} displayRender={(labels) => labels.join(' → ')} />;
}

export function NotFoundContentExample() {
  return <Cascader options={[]} notFoundContent="No matching studios" />;
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <Cascader options={branches} disabled={enabled} />
    </>
  );
}

export function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        allowClear
      </Checkbox>
      <Cascader options={branches} defaultValue={['studio', 'orion']} allowClear={enabled} />
    </>
  );
}

export function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Cascader options={branches} size={choices[choice]} />
    </>
  );
}

export function StatusExample() {
  const choices = ['warning', 'error'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Cascader options={branches} status={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <Cascader options={branches} label="Workspace" />;
}

export function HintExample() {
  return <Cascader options={branches} hint="Use a short name" />;
}

export function ErrorExample() {
  return <Cascader options={branches} error="A project name is required" />;
}

export function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <Cascader options={branches} onOpenChange={setShown} open={shown} />
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Cascader options={branches} onOpenChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function PlacementExample() {
  const choices = [
    'top-start',
    'top',
    'bottom',
    'left',
    'right',
    'bottom-start',
    'bottom-end',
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
      <Cascader options={branches} placement={choices[choice]} />
    </>
  );
}

export function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Cascader options={branches} popupClassName="studio-popup" />
    </>
  );
}

export function PopupStyleExample() {
  return <Cascader options={branches} popupStyle={{ border: '2px solid rebeccapurple' }} />;
}

export function MultipleExample() {
  const [paths, setPaths] = useState<string[][]>([]);
  return <>
    <Cascader multiple showSearch options={branches} value={paths} onChange={setPaths} label="Project locations" />
    <output aria-live="polite">{paths.map(path => path.join(' / ')).join(', ') || '—'}</output>
  </>;
}
