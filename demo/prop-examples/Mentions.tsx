import { useState } from 'react';
import { Mentions } from '../../src/entries/mentions';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export function OptionsExample() {
  return <Mentions options={[...options, { label: 'Lyra', value: 'lyra' }]} placeholder="@aurora" />;
}

export function ValueExample() {
  const [value, setValue] = useState('@aurora ');
  return <Mentions options={options} placeholder="@aurora" onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <Mentions options={options} placeholder="@aurora" defaultValue="@aurora " />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Mentions options={options} placeholder="@aurora" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnSelectExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Mentions
        options={options}
        placeholder="Type @ to mention someone"
        onSelect={(value) => setResult(JSON.stringify(value))}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnSearchExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Mentions
        options={options}
        placeholder="Type @ to mention someone"
        onSearch={(value) => setResult(value ?? '')}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function PrefixExample() {
  return <Mentions options={options} placeholder="@aurora" prefix={['@', '#']} />;
}

export function SplitExample() {
  return <Mentions options={options} placeholder="Type @ to mention someone" split=", " />;
}

export function FilterOptionExample() {
  return (
    <Mentions
      options={options}
      placeholder="Type @ to mention someone"
      filterOption={(query, option) => option.value.toLowerCase().startsWith(query.toLowerCase())}
    />
  );
}

export function NotFoundContentExample() {
  return (
    <Mentions options={[]} placeholder="Type @ to mention someone" notFoundContent="No matching studios" />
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
      <Mentions options={options} placeholder="@aurora" size={choices[choice]} />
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
      <Mentions options={options} placeholder="@aurora" status={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <Mentions options={options} placeholder="@aurora" label="Workspace" />;
}

export function HintExample() {
  return <Mentions options={options} placeholder="@aurora" hint="Use a short name" />;
}

export function ErrorExample() {
  return <Mentions options={options} placeholder="@aurora" error="A project name is required" />;
}

export function AutoSizeExample() {
  return <Mentions options={options} placeholder="@aurora" autoSize={{ minRows: 2, maxRows: 5 }} />;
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
      <Mentions options={options} placeholder="Type @ to mention someone" placement={choices[choice]} />
    </>
  );
}

export function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Mentions options={options} placeholder="Type @ to mention someone" popupClassName="studio-popup" />
    </>
  );
}

export function PopupStyleExample() {
  return (
    <Mentions
      options={options}
      placeholder="Type @ to mention someone"
      popupStyle={{ border: '2px solid rebeccapurple' }}
    />
  );
}

export function OptionRenderExample() {
  return (
    <Mentions
      options={options}
      placeholder="Type @ to mention someone"
      optionRender={(option) => <strong>✦ {option.label}</strong>}
    />
  );
}

export function PlaceholderExample() {
  return <Mentions options={options} placeholder="Aurora Studio" />;
}

export function DisabledExample() {
  return <Mentions options={options} placeholder="@aurora" disabled />;
}
