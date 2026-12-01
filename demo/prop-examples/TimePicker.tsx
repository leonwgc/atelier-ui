import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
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
      <Select
        className="prop-demo__choice"
        label="format"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <TimePicker defaultValue="09:30:00" size={choices[choice]} />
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        disabled
      </Checkbox>
      <TimePicker defaultValue="09:30:00" disabled={enabled} />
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
      <TimePicker defaultValue="15:30:00" allowClear={enabled} />
    </>
  );
}

export function ShowNowExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showNow
      </Checkbox>
      <TimePicker defaultValue="09:30:00" showNow={enabled} />
    </>
  );
}

export function OpenExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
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
      <Select
        className="prop-demo__choice"
        label="placement"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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

export function NeedConfirmExample() {
  const [value, setValue] = useState<string | null>('09:30');
  return <>
    <TimePicker needConfirm label="Meeting time" value={value} onChange={setValue} />
    <output aria-live="polite">{value}</output>
  </>;
}
