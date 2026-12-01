import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { TreeSelect, type TreeSelectValue } from '../../src/entries/tree-select';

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

export function TreeDataExample() {
  return <TreeSelect treeData={[...branches, { value: 'design', label: 'Design' }]} />;
}

export function ValueExample() {
  const [value, setValue] = useState<TreeSelectValue>('orion');
  return <TreeSelect treeData={branches} onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <TreeSelect treeData={branches} defaultValue="orion" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <TreeSelect treeData={branches} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function MultipleExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        multiple
      </Checkbox>
      <TreeSelect treeData={branches} multiple={enabled} />
    </>
  );
}

export function TreeCheckableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        treeCheckable
      </Checkbox>
      <TreeSelect treeData={branches} treeDefaultExpandAll treeCheckable={enabled} />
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
      <TreeSelect treeData={branches} showSearch={enabled} />
    </>
  );
}

export function TreeDefaultExpandAllExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        treeDefaultExpandAll
      </Checkbox>
      <TreeSelect treeData={branches} treeDefaultExpandAll={enabled} />
    </>
  );
}

export function TreeDefaultExpandedKeysExample() {
  return <TreeSelect treeData={branches} treeDefaultExpandedKeys={['studio']} />;
}

export function PlaceholderExample() {
  return <TreeSelect treeData={branches} placeholder="Aurora Studio" />;
}

export function NotFoundContentExample() {
  return <TreeSelect treeData={[]} notFoundContent="No matching studios" />;
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <TreeSelect treeData={branches} disabled={enabled} />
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
      <TreeSelect treeData={branches} defaultValue="orion" allowClear={enabled} />
    </>
  );
}

export function MaxTagCountExample() {
  return (
    <TreeSelect
      treeData={branches}
      multiple
      defaultValue={['aurora', 'orion']}
      treeDefaultExpandAll
      maxTagCount={1}
    />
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
      <TreeSelect treeData={branches} size={choices[choice]} />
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
      <TreeSelect treeData={branches} status={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <TreeSelect treeData={branches} label="Workspace" />;
}

export function HintExample() {
  return <TreeSelect treeData={branches} hint="Use a short name" />;
}

export function ErrorExample() {
  return <TreeSelect treeData={branches} error="A project name is required" />;
}

export function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <TreeSelect treeData={branches} onOpenChange={setShown} open={shown} />
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <TreeSelect treeData={branches} onOpenChange={(value) => setResult(JSON.stringify(value))} />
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
      <TreeSelect treeData={branches} placement={choices[choice]} />
    </>
  );
}

export function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <TreeSelect treeData={branches} popupClassName="studio-popup" />
    </>
  );
}

export function PopupStyleExample() {
  return <TreeSelect treeData={branches} popupStyle={{ border: '2px solid rebeccapurple' }} />;
}

export function PopupMatchSelectWidthExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        popupMatchSelectWidth
      </Checkbox>
      <TreeSelect treeData={branches} popupMatchSelectWidth={enabled} />
    </>
  );
}

export function VirtualExample() {
  const projects = Array.from({ length: 2000 }, (_, i) => ({ value: String(i), label: 'Project ' + (i + 1) }));
  return <TreeSelect treeData={projects} virtual={{ height: 200 }} showSearch label="Project directory" />;
}
