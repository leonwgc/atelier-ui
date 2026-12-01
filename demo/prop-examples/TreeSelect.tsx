import { useState } from 'react';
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        multiple
      </label>
      <TreeSelect treeData={branches} multiple={enabled} />
    </>
  );
}

export function TreeCheckableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        treeCheckable
      </label>
      <TreeSelect treeData={branches} treeDefaultExpandAll treeCheckable={enabled} />
    </>
  );
}

export function ShowSearchExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showSearch
      </label>
      <TreeSelect treeData={branches} showSearch={enabled} />
    </>
  );
}

export function TreeDefaultExpandAllExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        treeDefaultExpandAll
      </label>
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <TreeSelect treeData={branches} disabled={enabled} />
    </>
  );
}

export function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        allowClear
      </label>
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
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <TreeSelect treeData={branches} size={choices[choice]} />
    </>
  );
}

export function StatusExample() {
  const choices = ['warning', 'error'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        status{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        popupMatchSelectWidth
      </label>
      <TreeSelect treeData={branches} popupMatchSelectWidth={enabled} />
    </>
  );
}
