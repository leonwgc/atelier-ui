import { useState } from 'react';
import { Tree } from '../../src/entries/tree';

const branches = [
  {
    key: 'studio',
    title: 'Studio',
    children: [
      { key: 'aurora', title: 'Aurora' },
      { key: 'orion', title: 'Orion' },
    ],
  },
];

export function TreeDataExample() {
  return <Tree treeData={[...branches, { key: 'design', title: 'Design' }]} defaultExpandAll />;
}

export function CheckableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        checkable
      </label>
      <Tree treeData={branches} defaultExpandAll checkable={enabled} />
    </>
  );
}

export function CheckStrictlyExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        checkStrictly
      </label>
      <Tree treeData={branches} checkable defaultExpandAll checkStrictly={enabled} />
    </>
  );
}

export function SelectableExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        selectable
      </label>
      <Tree treeData={branches} defaultExpandAll selectable={enabled} />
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
      <Tree treeData={branches} defaultExpandAll multiple={enabled} />
    </>
  );
}

export function ExpandedKeysExample() {
  const [value, setValue] = useState(['studio']);
  return <Tree treeData={branches} onExpand={setValue} expandedKeys={value} />;
}

export function DefaultExpandedKeysExample() {
  return <Tree treeData={branches} defaultExpandedKeys={['studio']} />;
}

export function DefaultExpandAllExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        defaultExpandAll
      </label>
      <Tree treeData={branches} defaultExpandAll={enabled} />
    </>
  );
}

export function OnExpandExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Tree treeData={branches} onExpand={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function SelectedKeysExample() {
  const [value, setValue] = useState(['orion']);
  return <Tree treeData={branches} onSelect={setValue} defaultExpandAll selectedKeys={value} />;
}

export function DefaultSelectedKeysExample() {
  return <Tree treeData={branches} defaultExpandAll defaultSelectedKeys={['orion']} />;
}

export function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Tree treeData={branches} defaultExpandAll onSelect={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function CheckedKeysExample() {
  const [value, setValue] = useState(['aurora']);
  return <Tree treeData={branches} onCheck={setValue} checkable defaultExpandAll checkedKeys={value} />;
}

export function DefaultCheckedKeysExample() {
  return <Tree treeData={branches} checkable defaultExpandAll defaultCheckedKeys={['aurora']} />;
}

export function OnCheckExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Tree
        treeData={branches}
        checkable
        defaultExpandAll
        onCheck={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function ShowLineExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showLine
      </label>
      <Tree treeData={branches} defaultExpandAll showLine={enabled} />
    </>
  );
}

export function ShowIconExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showIcon
      </label>
      <Tree treeData={branches} defaultExpandAll showIcon={enabled} />
    </>
  );
}

export function IconExample() {
  return <Tree treeData={branches} defaultExpandAll showIcon icon="✦" />;
}

export function SwitcherIconExample() {
  return <Tree treeData={branches} defaultExpandAll switcherIcon="▸" />;
}

export function TitleRenderExample() {
  return <Tree treeData={branches} defaultExpandAll titleRender={(node) => <strong>{node.title}</strong>} />;
}

export function FilterValueExample() {
  return <Tree treeData={branches} defaultExpandAll filterValue="Aurora" />;
}

export function LoadDataExample() {
  const [loaded, setLoaded] = useState(false);
  return (
    <Tree
      treeData={[
        {
          key: 'studio',
          title: 'Studio',
          isLeaf: false,
          children: loaded ? branches[0].children : undefined,
        },
      ]}
      loadData={async () => {
        setLoaded(true);
      }}
    />
  );
}

export function ExpandActionExample() {
  return <Tree treeData={branches} defaultExpandAll expandAction="click" />;
}

export function BlockNodeExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        blockNode
      </label>
      <Tree treeData={branches} defaultExpandAll blockNode={enabled} />
    </>
  );
}

export function LabelExample() {
  return <Tree treeData={branches} defaultExpandAll label="Workspace" />;
}
