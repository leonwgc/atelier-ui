import { Watermark } from '../../src/entries/watermark';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export function ContentExample() {
  return (
    <Watermark content={['Aurora', 'Internal']}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}

export function ImageExample() {
  return (
    <Watermark content="Studio" image={swatch}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}

export function WidthExample() {
  return (
    <Watermark content="Studio" width={90}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}

export function HeightExample() {
  return (
    <Watermark content="Studio" height={48}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}

export function RotateExample() {
  return (
    <Watermark content="Studio" rotate={-45}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}

export function ZIndexExample() {
  return (
    <Watermark content="Studio" zIndex={1400}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}

export function GapExample() {
  return (
    <Watermark content="Studio" gap={[24, 24]}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}

export function OffsetExample() {
  return (
    <Watermark content="Studio" offset={[8, 16]}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}

export function FontExample() {
  return (
    <Watermark content="Studio" font={{ color: 'rgba(104, 92, 246, .4)', fontSize: 18 }}>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}

export function FullscreenExample() {
  return (
    <Watermark content="Studio" fullscreen>
      <div style={{ minHeight: 160 }}>Aurora Studio</div>
    </Watermark>
  );
}

export function ChildrenExample() {
  return (
    <Watermark content="Studio">
      <strong>Aurora Studio</strong>
    </Watermark>
  );
}
