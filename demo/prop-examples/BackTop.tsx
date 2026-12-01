import { useState, useRef } from 'react';
import { BackTop } from '../../src/entries/float-button';

export function VisibilityHeightExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>Aurora ↓</p>
      <div style={{ paddingTop: 160 }}>
        <BackTop inline visibilityHeight={48} target={() => scrollBox.current ?? window} />
      </div>
    </div>
  );
}

export function TargetExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>Aurora ↓</p>
      <div style={{ paddingTop: 160 }}>
        <BackTop inline visibilityHeight={0} target={() => scrollBox.current ?? window} />
      </div>
    </div>
  );
}

export function DurationExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>Aurora ↓</p>
      <div style={{ paddingTop: 160 }}>
        <BackTop inline visibilityHeight={0} target={() => scrollBox.current ?? window} duration={900} />
      </div>
    </div>
  );
}

export function OnClickExample() {
  const [result, setResult] = useState('');
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <>
      <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
        <p>Aurora ↓</p>
        <div style={{ paddingTop: 160 }}>
          <BackTop
            inline
            visibilityHeight={0}
            target={() => scrollBox.current ?? window}
            onClick={() => setResult('onClick')}
          />
        </div>
      </div>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function IconExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>Aurora ↓</p>
      <div style={{ paddingTop: 160 }}>
        <BackTop inline visibilityHeight={0} target={() => scrollBox.current ?? window} icon="✦" />
      </div>
    </div>
  );
}

export function TypeExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  const choices = ['primary', 'default'] as const;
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
      <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
        <p>Aurora ↓</p>
        <div style={{ paddingTop: 160 }}>
          <BackTop
            inline
            visibilityHeight={0}
            target={() => scrollBox.current ?? window}
            type={choices[choice]}
          />
        </div>
      </div>
    </>
  );
}

export function DescriptionExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>Aurora ↓</p>
      <div style={{ paddingTop: 160 }}>
        <BackTop
          inline
          visibilityHeight={0}
          target={() => scrollBox.current ?? window}
          description="Aurora Studio"
        />
      </div>
    </div>
  );
}

export function ShapeExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  const choices = ['square', 'circle'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        shape{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
        <p>Aurora ↓</p>
        <div style={{ paddingTop: 160 }}>
          <BackTop
            inline
            visibilityHeight={0}
            target={() => scrollBox.current ?? window}
            shape={choices[choice]}
          />
        </div>
      </div>
    </>
  );
}

export function HtmlTypeExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  const choices = ['reset', 'submit', 'button'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        htmlType{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <form>
        <input aria-label="Studio" defaultValue="Aurora" />
        <BackTop
          inline
          visibilityHeight={0}
          target={() => scrollBox.current ?? window}
          description="Reset"
          htmlType={choices[choice]}
        />
      </form>
    </>
  );
}

export function TooltipExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>Aurora ↓</p>
      <div style={{ paddingTop: 160 }}>
        <BackTop
          inline
          visibilityHeight={0}
          target={() => scrollBox.current ?? window}
          tooltip="Studio settings"
        />
      </div>
    </div>
  );
}

export function BadgeExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
      <p>Aurora ↓</p>
      <div style={{ paddingTop: 160 }}>
        <BackTop
          inline
          visibilityHeight={0}
          target={() => scrollBox.current ?? window}
          badge={{ count: 3 }}
        />
      </div>
    </div>
  );
}

export function InlineExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        inline
      </label>
      <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
        <p>Aurora ↓</p>
        <div style={{ paddingTop: 160 }}>
          <BackTop inline={enabled} visibilityHeight={0} target={() => scrollBox.current ?? window} />
        </div>
      </div>
    </>
  );
}
