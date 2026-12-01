import { useState } from 'react';
import { Select } from '../../src/entries/select';
import { Image } from '../../src/entries/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export function SrcExample() {
  return <Image src={swatch.replace('685cf6', '27816a')} alt="Violet swatch" width={120} />;
}

export function AltExample() {
  return <Image src={swatch} alt="Violet studio logo" width={120} />;
}

export function PreviewExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} preview={false} />;
}

export function FallbackExample() {
  return <Image src="data:image/png;base64,AA==" alt="Violet swatch" width={120} fallback={swatch} />;
}

export function PlaceholderExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} placeholder={<span>Loading…</span>} />;
}

export function FitExample() {
  const choices = [
    'contain',
    '-moz-initial',
    'inherit',
    'initial',
    'revert',
    'revert-layer',
    'unset',
    'none',
    'cover',
    'fill',
    'scale-down',
  ] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="fit"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Image src={swatch} alt="Violet swatch" width={100} height={100} fit={choices[choice]} />
    </>
  );
}

export function RoundedExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} rounded={24} />;
}

export function OnPreviewOpenExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Image src={swatch} alt="Violet swatch" width={120} onPreviewOpen={() => setResult('onPreviewOpen')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function WidthExample() {
  return <Image src={swatch} alt="Violet swatch" width={320} />;
}

export function HeightExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} height={96} />;
}
