import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { ImagePreviewGroup, Image } from '../../src/entries/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export function ItemsExample() {
  return (
    <ImagePreviewGroup items={[swatch, swatch.replace('685cf6', '27816a')]}>
      <>
        <Image src={swatch} alt="Violet" width={80} />
        <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
      </>
    </ImagePreviewGroup>
  );
}

export function CurrentExample() {
  const [value, setValue] = useState(1);
  return (
    <ImagePreviewGroup
      onChange={setValue}
      items={[swatch, swatch.replace('685cf6', '27816a')]}
      current={value}
    >
      <>
        <Image src={swatch} alt="Violet" width={80} />
        <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
      </>
    </ImagePreviewGroup>
  );
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ImagePreviewGroup
        items={[swatch, swatch.replace('685cf6', '27816a')]}
        onChange={(value) => setResult(JSON.stringify(value))}
      >
        <>
          <Image src={swatch} alt="Violet" width={80} />
          <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
        </>
      </ImagePreviewGroup>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function VisibleExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <ImagePreviewGroup onVisibleChange={setShown} visible={shown}>
        <>
          <Image src={swatch} alt="Violet" width={80} />
          <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
        </>
      </ImagePreviewGroup>
    </>
  );
}

export function OnVisibleChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ImagePreviewGroup onVisibleChange={(value) => setResult(JSON.stringify(value))}>
        <>
          <Image src={swatch} alt="Violet" width={80} />
          <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
        </>
      </ImagePreviewGroup>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function ChildrenExample() {
  return (
    <ImagePreviewGroup>
      <strong>Aurora Studio</strong>
    </ImagePreviewGroup>
  );
}
