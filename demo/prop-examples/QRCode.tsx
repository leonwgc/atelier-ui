import { useState } from 'react';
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
      <label>
        type{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <QRCode value="Aurora Studio" type={choices[choice]} />
    </>
  );
}

export function ErrorLevelExample() {
  const choices = ['H', 'L', 'M', 'Q'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        errorLevel{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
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
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        bordered
      </label>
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
      statusRender={(status, { onRefresh }) => <button onClick={onRefresh}>{status} ↻</button>}
    />
  );
}

export function TitleExample() {
  return <QRCode value="Aurora Studio" title="Project settings" />;
}
