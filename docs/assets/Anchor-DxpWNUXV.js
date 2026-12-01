import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{t as r}from"./Checkbox-DoQbb7DP.js";import{Q as i}from"./index-Ccf7y596.js";var a=e(),o=t(),s=[{href:`#prop-aurora`,title:`Aurora`},{href:`#prop-orion`,title:`Orion`}];function c(){let e=(0,a.useRef)(null);return(0,o.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,o.jsx)(i,{items:s.slice(0,1),getContainer:()=>e.current??window}),(0,o.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,o.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})}function l(){let e=(0,a.useRef)(null);return(0,o.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,o.jsx)(i,{items:s,getContainer:()=>e.current??window,offsetTop:32}),(0,o.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,o.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})}function u(){let e=(0,a.useRef)(null);return(0,o.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,o.jsx)(i,{items:s,getContainer:()=>e.current??window,bounds:16}),(0,o.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,o.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})}function d(){let e=(0,a.useRef)(null);return(0,o.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,o.jsx)(i,{items:s,getContainer:()=>e.current??window,targetOffset:32}),(0,o.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,o.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})}function f(){let e=(0,a.useRef)(null),t=[`horizontal`,`vertical`],[r,c]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`direction`,size:`sm`,options:t.map((e,t)=>({label:String(e),value:String(t)})),value:String(r),onChange:e=>c(Number(e))}),(0,o.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,o.jsx)(i,{items:s,getContainer:()=>e.current??window,direction:t[r]}),(0,o.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,o.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})]})}function p(){let e=(0,a.useRef)(null),[t,n]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:t,onChange:e=>n(e.target.checked),children:`affix`}),(0,o.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,o.jsx)(i,{items:s,getContainer:()=>e.current??window,affix:t}),(0,o.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,o.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})]})}function m(){let e=(0,a.useRef)(null);return(0,o.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,o.jsx)(i,{items:s,getContainer:()=>e.current??window}),(0,o.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,o.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})}function h(){let e=(0,a.useRef)(null),[t,n]=(0,a.useState)(!0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{checked:t,onChange:e=>n(e.target.checked),children:`replace`}),(0,o.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,o.jsx)(i,{items:s,getContainer:()=>e.current??window,replace:t}),(0,o.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,o.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})]})}function g(){let[e,t]=(0,a.useState)(``),n=(0,a.useRef)(null);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(`div`,{ref:n,style:{height:150,overflow:`auto`},children:[(0,o.jsx)(i,{items:s,getContainer:()=>n.current??window,onChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,o.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function _(){let[e,t]=(0,a.useState)(``),n=(0,a.useRef)(null);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(`div`,{ref:n,style:{height:150,overflow:`auto`},children:[(0,o.jsx)(i,{items:s,getContainer:()=>n.current??window,onClick:(e,n)=>t(n.href)}),(0,o.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,o.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var v=[{prop:`items`,Demo:c,code:`import { useRef } from 'react';
import { Anchor } from 'atelier-ui/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export default function ItemsExample() {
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
}`},{prop:`offsetTop`,Demo:l,code:`import { useRef } from 'react';
import { Anchor } from 'atelier-ui/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export default function OffsetTopExample() {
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
}`},{prop:`bounds`,Demo:u,code:`import { useRef } from 'react';
import { Anchor } from 'atelier-ui/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export default function BoundsExample() {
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
}`},{prop:`targetOffset`,Demo:d,code:`import { useRef } from 'react';
import { Anchor } from 'atelier-ui/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export default function TargetOffsetExample() {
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
}`},{prop:`direction`,Demo:f,code:`import { useState, useRef } from 'react';
import { Select } from 'atelier-ui/select';
import { Anchor } from 'atelier-ui/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export default function DirectionExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  const choices = ['horizontal', 'vertical'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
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
}`},{prop:`affix`,Demo:p,code:`import { useState, useRef } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Anchor } from 'atelier-ui/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export default function AffixExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        affix
      </Checkbox>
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
}`},{prop:`getContainer`,Demo:m,code:`import { useRef } from 'react';
import { Anchor } from 'atelier-ui/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export default function GetContainerExample() {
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
}`},{prop:`replace`,Demo:h,code:`import { useState, useRef } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Anchor } from 'atelier-ui/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export default function ReplaceExample() {
  const scrollBox = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        replace
      </Checkbox>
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
}`},{prop:`onChange`,Demo:g,code:`import { useState, useRef } from 'react';
import { Anchor } from 'atelier-ui/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export default function OnChangeExample() {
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
}`},{prop:`onClick`,Demo:_,code:`import { useState, useRef } from 'react';
import { Anchor } from 'atelier-ui/anchor';

const items = [
  { href: '#prop-aurora', title: 'Aurora' },
  { href: '#prop-orion', title: 'Orion' },
];

export default function OnClickExample() {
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
}`}];export{v as default};