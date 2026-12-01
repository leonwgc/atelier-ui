import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { QRCode } from '../../src/entries/qrcode';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export function ValueExample() {
  return <QRCode value="https://example.com/studio" />;
}

export function SizeExample() {
  return <QRCode value="Aurora Studio" size={208} />;
}

export function TypeExample() {
  const choices = ['canvas', 'svg'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <QRCode value="Aurora Studio" type={choices[choice]} />
    </>
  );
}

export function ErrorLevelExample() {
  const choices = ['H', 'L', 'M', 'Q'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="errorLevel"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <QRCode value="Aurora Studio" errorLevel={choices[choice]} />
    </>
  );
}

export function ColorExample() {
  return <QRCode value="Aurora Studio" color="#27816a" />;
}

export function BgColorExample() {
  return <QRCode value="Aurora Studio" bgColor="#f0efff" />;
}

export function IconExample() {
  return <QRCode value="Aurora Studio" icon={swatch} />;
}

export function IconSizeExample() {
  return <QRCode value="Aurora Studio" icon={swatch} iconSize={28} />;
}

export function BorderedExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        bordered
      </Checkbox>
      <QRCode value="Aurora Studio" bordered={enabled} />
    </>
  );
}

export function MarginExample() {
  return <QRCode value="Aurora Studio" margin={4} />;
}

export function StatusExample() {
  const choices = ['expired', 'loading', 'active', 'scanned'] as const;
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
      <QRCode value="Aurora Studio" status={choices[choice]} />
    </>
  );
}

export function OnRefreshExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <QRCode value="Aurora Studio" status="expired" onRefresh={() => setResult('onRefresh')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function StatusRenderExample() {
  return (
    <QRCode
      value="Aurora Studio"
      status="expired"
      statusRender={(status, { onRefresh }) => <Button onClick={onRefresh}>{status} ↻</Button>}
    />
  );
}

export function TitleExample() {
  return <QRCode value="Aurora Studio" title="Project settings" />;
}
