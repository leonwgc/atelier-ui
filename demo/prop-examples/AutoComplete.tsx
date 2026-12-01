import { useState } from 'react';
import { AutoComplete } from '../../src/entries/auto-complete';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export function OptionsExample() {
  return <AutoComplete options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
}

export function ValueExample() {
  const [value, setValue] = useState('orion');
  return <AutoComplete options={options} onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <AutoComplete options={options} defaultValue="orion" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <AutoComplete options={options} onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <AutoComplete options={options} onSelect={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnSearchExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <AutoComplete options={options} onSearch={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function FilterOptionExample() {
  return (
    <AutoComplete
      options={options}
      filterOption={(query, option) => option.value.toLowerCase().startsWith(query.toLowerCase())}
    />
  );
}

export function HighlightExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        highlight
      </label>
      <AutoComplete options={options} highlight={enabled} />
    </>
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
      <AutoComplete options={options} size={choices[choice]} />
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
      <AutoComplete options={options} status={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <AutoComplete options={options} label="Workspace" />;
}

export function HintExample() {
  return <AutoComplete options={options} hint="Use a short name" />;
}

export function ErrorExample() {
  return <AutoComplete options={options} error="A project name is required" />;
}

export function AllowClearExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        allowClear
      </label>
      <AutoComplete options={options} defaultValue="orion" allowClear={enabled} />
    </>
  );
}

export function PrefixExample() {
  return <AutoComplete options={options} prefix="@" />;
}

export function SuffixExample() {
  return <AutoComplete options={options} suffix="USD" />;
}

export function NotFoundContentExample() {
  return <AutoComplete options={[]} notFoundContent="No matching studios" />;
}

export function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <AutoComplete options={options} onOpenChange={setShown} open={shown} />
    </>
  );
}

export function DefaultOpenExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        defaultOpen
      </label>
      <AutoComplete options={options} defaultOpen={enabled} />
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <AutoComplete options={options} onOpenChange={(value) => setResult(JSON.stringify(value))} />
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
      <AutoComplete options={options} placement={choices[choice]} />
    </>
  );
}

export function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <AutoComplete options={options} popupClassName="studio-popup" />
    </>
  );
}

export function PopupStyleExample() {
  return <AutoComplete options={options} popupStyle={{ border: '2px solid rebeccapurple' }} />;
}

export function PopupMatchSelectWidthExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        popupMatchSelectWidth
      </label>
      <AutoComplete options={options} popupMatchSelectWidth={enabled} />
    </>
  );
}

export function PopupRenderExample() {
  return (
    <AutoComplete
      options={options}
      popupRender={(menu) => (
        <div>
          <strong>Studio</strong>
          {menu}
        </div>
      )}
    />
  );
}

export function OptionRenderExample() {
  return <AutoComplete options={options} optionRender={(option) => <strong>✦ {option.label}</strong>} />;
}

export function PlaceholderExample() {
  return <AutoComplete options={options} placeholder="Aurora Studio" />;
}

export function DisabledExample() {
  return <AutoComplete options={options} disabled />;
}
