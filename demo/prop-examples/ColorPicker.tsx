import { useState } from 'react';
import { ColorPicker } from '../../src/entries/color-picker';

export function ValueExample() {
  const [value, setValue] = useState('#27816a');
  return <ColorPicker onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <ColorPicker defaultValue="#27816a" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ColorPicker defaultValue="#685cf6" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnChangeCompleteExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ColorPicker defaultValue="#685cf6" onChangeComplete={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function FormatExample() {
  const choices = ['rgb', 'hex', 'hsl'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        format{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <ColorPicker defaultValue="#685cf6" format={choices[choice]} />
    </>
  );
}

export function ShowAlphaExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showAlpha
      </label>
      <ColorPicker defaultValue="#685cf6" showAlpha={enabled} />
    </>
  );
}

export function ShowTextExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showText
      </label>
      <ColorPicker defaultValue="#685cf6" showText={enabled} />
    </>
  );
}

export function PresetsExample() {
  return <ColorPicker defaultValue="#685cf6" presets={['#685cf6', '#27816a', '#bb6323']} />;
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <ColorPicker defaultValue="#685cf6" disabled={enabled} />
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
      <ColorPicker defaultValue="#27816a" allowClear={enabled} />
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
      <ColorPicker defaultValue="#685cf6" size={choices[choice]} />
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
      <ColorPicker defaultValue="#685cf6" status={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <ColorPicker defaultValue="#685cf6" label="Workspace" />;
}

export function HintExample() {
  return <ColorPicker defaultValue="#685cf6" hint="Use a short name" />;
}

export function ErrorExample() {
  return <ColorPicker defaultValue="#685cf6" error="A project name is required" />;
}

export function PlaceholderExample() {
  return <ColorPicker defaultValue="" placeholder="Aurora Studio" />;
}

export function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <ColorPicker defaultValue="#685cf6" onOpenChange={setShown} open={shown} />
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ColorPicker defaultValue="#685cf6" onOpenChange={(value) => setResult(JSON.stringify(value))} />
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
      <ColorPicker defaultValue="#685cf6" placement={choices[choice]} />
    </>
  );
}

export function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <ColorPicker defaultValue="#685cf6" popupClassName="studio-popup" />
    </>
  );
}

export function PopupStyleExample() {
  return <ColorPicker defaultValue="#685cf6" popupStyle={{ border: '2px solid rebeccapurple' }} />;
}
