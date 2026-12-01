import { useState, useRef } from 'react';
import { Anchor } from '../../src/entries/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export function ItemsExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 150, overflow: 'auto' }}>
      <Anchor items={items.slice(0, 1)} getContainer={() => scrollBox.current ?? window} />
      <section id="prop-aurora" style={{ height: 160 }}>
        Aurora
      </section>
      <section id="prop-orion" style={{ height: 160 }}>
        Orion
      </section>
    </div>
  );
}

export function OffsetTopExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 150, overflow: 'auto' }}>
      <Anchor items={items} getContainer={() => scrollBox.current ?? window} offsetTop={32} />
      <section id="prop-aurora" style={{ height: 160 }}>
        Aurora
      </section>
      <section id="prop-orion" style={{ height: 160 }}>
        Orion
      </section>
    </div>
  );
}

export function BoundsExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 150, overflow: 'auto' }}>
      <Anchor items={items} getContainer={() => scrollBox.current ?? window} bounds={16} />
      <section id="prop-aurora" style={{ height: 160 }}>
        Aurora
      </section>
      <section id="prop-orion" style={{ height: 160 }}>
        Orion
      </section>
    </div>
  );
}

export function TargetOffsetExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 150, overflow: 'auto' }}>
      <Anchor items={items} getContainer={() => scrollBox.current ?? window} targetOffset={32} />
      <section id="prop-aurora" style={{ height: 160 }}>
        Aurora
      </section>
      <section id="prop-orion" style={{ height: 160 }}>
        Orion
      </section>
    </div>
  );
}

export function DirectionExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  const choices = ['horizontal', 'vertical'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        direction{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <div ref={scrollBox} style={{ height: 150, overflow: 'auto' }}>
        <Anchor items={items} getContainer={() => scrollBox.current ?? window} direction={choices[choice]} />
        <section id="prop-aurora" style={{ height: 160 }}>
          Aurora
        </section>
        <section id="prop-orion" style={{ height: 160 }}>
          Orion
        </section>
      </div>
    </>
  );
}

export function AffixExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        affix
      </label>
      <div ref={scrollBox} style={{ height: 150, overflow: 'auto' }}>
        <Anchor items={items} getContainer={() => scrollBox.current ?? window} affix={enabled} />
        <section id="prop-aurora" style={{ height: 160 }}>
          Aurora
        </section>
        <section id="prop-orion" style={{ height: 160 }}>
          Orion
        </section>
      </div>
    </>
  );
}

export function GetContainerExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 150, overflow: 'auto' }}>
      <Anchor items={items} getContainer={() => scrollBox.current ?? window} />
      <section id="prop-aurora" style={{ height: 160 }}>
        Aurora
      </section>
      <section id="prop-orion" style={{ height: 160 }}>
        Orion
      </section>
    </div>
  );
}

export function ReplaceExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        replace
      </label>
      <div ref={scrollBox} style={{ height: 150, overflow: 'auto' }}>
        <Anchor items={items} getContainer={() => scrollBox.current ?? window} replace={enabled} />
        <section id="prop-aurora" style={{ height: 160 }}>
          Aurora
        </section>
        <section id="prop-orion" style={{ height: 160 }}>
          Orion
        </section>
      </div>
    </>
  );
}

export function OnChangeExample() {
  const [result, setResult] = useState('');
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={scrollBox} style={{ height: 150, overflow: 'auto' }}>
        <Anchor
          items={items}
          getContainer={() => scrollBox.current ?? window}
          onChange={(value) => setResult(JSON.stringify(value))}
        />
        <section id="prop-aurora" style={{ height: 160 }}>
          Aurora
        </section>
        <section id="prop-orion" style={{ height: 160 }}>
          Orion
        </section>
      </div>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnClickExample() {
  const [result, setResult] = useState('');
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={scrollBox} style={{ height: 150, overflow: 'auto' }}>
        <Anchor
          items={items}
          getContainer={() => scrollBox.current ?? window}
          onClick={(_event, item) => setResult(item.href)}
        />
        <section id="prop-aurora" style={{ height: 160 }}>
          Aurora
        </section>
        <section id="prop-orion" style={{ height: 160 }}>
          Orion
        </section>
      </div>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}
