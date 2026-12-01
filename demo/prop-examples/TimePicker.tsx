import { useState } from 'react';
import { TimePicker } from '../../src/entries/time-picker';

export function ValueExample() {
  const [value, setValue] = useState<string | null>('15:30:00');
  return <TimePicker onChange={setValue} value={value} />;
}

export function DefaultValueExample() {
  return <TimePicker defaultValue="15:30:00" />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <TimePicker defaultValue="09:30:00" onChange={(value) => setResult(value ?? '')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function FormatExample() {
  const choices = ['HH:mm:ss', 'HH:mm'] as const;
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
      <TimePicker defaultValue="09:30:00" format={choices[choice]} />
    </>
  );
}

export function HourStepExample() {
  return <TimePicker defaultValue="09:30:00" hourStep={3} />;
}

export function MinuteStepExample() {
  return <TimePicker defaultValue="09:30:00" minuteStep={15} />;
}

export function SecondStepExample() {
  return <TimePicker defaultValue="09:30:00" format="HH:mm:ss" secondStep={15} />;
}

export function DisabledHoursExample() {
  return <TimePicker defaultValue="09:30:00" disabledHours={() => [0, 1, 2, 3]} />;
}

export function DisabledMinutesExample() {
  return <TimePicker defaultValue="09:30:00" disabledMinutes={(hour) => (hour === 9 ? [15, 30] : [])} />;
}

export function DisabledSecondsExample() {
  return <TimePicker defaultValue="09:30:00" format="HH:mm:ss" disabledSeconds={() => [0, 15, 30]} />;
}

export function MinTimeExample() {
  return <TimePicker defaultValue="09:30:00" minTime="09:00:00" />;
}

export function MaxTimeExample() {
  return <TimePicker defaultValue="09:30:00" maxTime="17:30:00" />;
}

export function PlaceholderExample() {
  return <TimePicker placeholder="Aurora Studio" />;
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
      <TimePicker defaultValue="09:30:00" size={choices[choice]} />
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
      <TimePicker defaultValue="09:30:00" status={choices[choice]} />
    </>
  );
}

export function LabelExample() {
  return <TimePicker defaultValue="09:30:00" label="Workspace" />;
}

export function HintExample() {
  return <TimePicker defaultValue="09:30:00" hint="Use a short name" />;
}

export function ErrorExample() {
  return <TimePicker defaultValue="09:30:00" error="A project name is required" />;
}

export function DisabledExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        disabled
      </label>
      <TimePicker defaultValue="09:30:00" disabled={enabled} />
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
      <TimePicker defaultValue="15:30:00" allowClear={enabled} />
    </>
  );
}

export function ShowNowExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showNow
      </label>
      <TimePicker defaultValue="09:30:00" showNow={enabled} />
    </>
  );
}

export function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <TimePicker defaultValue="09:30:00" onOpenChange={setShown} open={shown} />
    </>
  );
}

export function OnOpenChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <TimePicker defaultValue="09:30:00" onOpenChange={(value) => setResult(JSON.stringify(value))} />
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
      <TimePicker defaultValue="09:30:00" placement={choices[choice]} />
    </>
  );
}

export function PopupClassNameExample() {
  return (
    <>
      <style>{'.studio-popup { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <TimePicker defaultValue="09:30:00" popupClassName="studio-popup" />
    </>
  );
}

export function PopupStyleExample() {
  return <TimePicker defaultValue="09:30:00" popupStyle={{ border: '2px solid rebeccapurple' }} />;
}
