import { useState, useRef } from 'react';
import { Carousel, type CarouselRef } from '../../src/entries/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export function ChildrenExample() {
  return (
    <Carousel>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Carousel>
  );
}

export function ItemsExample() {
  return <Carousel items={['Design', 'Review', 'Publish']} />;
}

export function AutoplayExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        autoplay
      </label>
      <Carousel items={items} autoplay={enabled} />
    </>
  );
}

export function AutoplaySpeedExample() {
  return <Carousel items={items} autoplay autoplaySpeed={1200} />;
}

export function PauseOnHoverExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        pauseOnHover
      </label>
      <Carousel items={items} autoplay pauseOnHover={enabled} />
    </>
  );
}

export function EffectExample() {
  const choices = ['fade', 'slide'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        effect{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Carousel items={items} effect={choices[choice]} />
    </>
  );
}

export function DotsExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        dots
      </label>
      <Carousel items={items} dots={enabled} />
    </>
  );
}

export function DotPositionExample() {
  const choices = ['left', 'top', 'bottom', 'right'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        dotPosition{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Carousel items={items} dotPosition={choices[choice]} />
    </>
  );
}

export function ArrowsExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        arrows
      </label>
      <Carousel items={items} arrows={enabled} />
    </>
  );
}

export function InfiniteExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        infinite
      </label>
      <Carousel items={items} infinite={enabled} />
    </>
  );
}

export function DraggableExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        draggable
      </label>
      <Carousel items={items} draggable={enabled} />
    </>
  );
}

export function SpeedExample() {
  return <Carousel items={items} speed={900} />;
}

export function CurrentExample() {
  const [value, setValue] = useState(1);
  return <Carousel items={items} onChange={setValue} current={value} />;
}

export function DefaultCurrentExample() {
  return <Carousel items={items} defaultCurrent={1} />;
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Carousel items={items} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function BeforeChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Carousel items={items} beforeChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function AfterChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Carousel items={items} afterChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function AspectRatioExample() {
  return <Carousel items={items} aspectRatio={2.5} />;
}

export function LabelExample() {
  return <Carousel items={items} label="Workspace" />;
}

export function RefExample() {
  const list = useRef<CarouselRef>(null);
  return (
    <>
      <button type="button" onClick={() => list.current?.next()}>
        →
      </button>
      <Carousel items={items} ref={list} />
    </>
  );
}
