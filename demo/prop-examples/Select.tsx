import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Checkbox } from '../../src/entries/checkbox';
import { Select, type SelectValue } from '../../src/entries/select';

const options = [
  { label: 'Aurora', value: 'aurora' },
  { label: 'Orion', value: 'orion' },
  { label: 'Vega', value: 'vega', disabled: true },
];

export function OptionsExample() {
  return <Select options={[...options, { label: 'Lyra', value: 'lyra' }]} />;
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
      <Select options={options} size={choices[choice]} />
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
      <Select options={options} status={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <Select options={options} label="Workspace" />;
}

export function HintExample() {
  return <Select options={options} hint="Use a short name" />;
}

export function ErrorExample() {
  return <Select options={options} error="A project name is required" />;
}

export function PlaceholderExample() {
  return <Select options={options} placeholder="Aurora Studio" />;
}

export function SearchableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        searchable
      </Checkbox>
      <Select options={options} searchable={enabled} />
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
      <Select options={options} multiple={enabled} />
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
      <Select options={options} disabled={enabled} />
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
      <Select options={options} defaultValue="orion" allowClear={enabled} />
    </>
  );
}

export function MaxTagCountExample() {
  return <Select options={options} multiple defaultValue={['aurora', 'orion']} maxTagCount={1} />;
}

export function NameExample() {
  return <Select options={options} name="studio" />;
}

export function PrefixExample() {
  return <Select options={options} prefix="@" />;
}

export function ValueExample() {
  const [value, setValue] = useState<SelectValue>('orion');
  return <Select options={options} onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <Select options={options} defaultValue="orion" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Select options={options} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnSearchExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Select options={options} searchable onSearch={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function FilterOptionExample() {
  return (
    <Select
      options={options}
      searchable
      filterOption={(query, option) => option.value.toLowerCase().startsWith(query.toLowerCase())}
    />
  );
}

export function NotFoundContentExample() {
  return <Select options={[]} notFoundContent="No matching studios" />;
}

export function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <Select options={options} onOpenChange={setShown} open={shown} />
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
      <Select options={options} defaultOpen={enabled} />
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Select options={options} onOpenChange={(value) => setResult(JSON.stringify(value))} />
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
      <Select options={options} placement={choices[choice]} />
    </>
  );
}

export function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Select options={options} popupClassName="studio-popup" />
    </>
  );
}

export function PopupStyleExample() {
  return <Select options={options} popupStyle={{ border: '2px solid rebeccapurple' }} />;
}

export function PopupMatchSelectWidthExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        popupMatchSelectWidth
      </Checkbox>
      <Select options={options} popupMatchSelectWidth={enabled} />
    </>
  );
}

export function PopupRenderExample() {
  return (
    <Select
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
  return <Select options={options} optionRender={(option) => <strong>✦ {option.label}</strong>} />;
}

export function LabelRenderExample() {
  return (
    <Select
      options={options}
      defaultValue="orion"
      labelRender={(option) => <strong>✓ {option.label}</strong>}
    />
  );
}

export function AllowCreateExample() {
  return <Select multiple allowCreate label="Project tags" placeholder="Choose or type a tag"
    options={[{ value: 'design', label: 'Design' }]} />;
}

export function MaxCountExample() {
  return <Select multiple maxCount={2} label="Choose two reviewers"
    options={['Ada', 'Luna', 'Alex'].map(name => ({ label: name, value: name }))} />;
}
