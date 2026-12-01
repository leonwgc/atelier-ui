import { useState, useRef } from 'react';
import { Select } from '../../src/entries/select';
import { Checkbox } from '../../src/entries/checkbox';
import { Input } from '../../src/entries/input';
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
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
      <Select
        className="prop-demo__choice"
        label="shape"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
  const [studio, setStudio] = useState('Aurora');
  const scrollBox = useRef<HTMLDivElement>(null);
  const choices = ['reset', 'submit', 'button'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="htmlType"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <form onReset={() => setStudio('Aurora')} onSubmit={event => event.preventDefault()}>
        <Input label="Studio" value={studio} onChange={event => setStudio(event.target.value)} />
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
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        inline
      </Checkbox>
      <div ref={scrollBox} style={{ height: 140, overflow: 'auto' }}>
        <p>Aurora ↓</p>
        <div style={{ paddingTop: 160 }}>
          <BackTop inline={enabled} visibilityHeight={0} target={() => scrollBox.current ?? window} />
        </div>
      </div>
    </>
  );
}
