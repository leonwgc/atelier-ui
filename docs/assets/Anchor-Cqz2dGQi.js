import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{ot as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{href:`#prop-aurora`,title:`Aurora`},{href:`#prop-orion`,title:`Orion`}];function o(){let e=(0,r.useRef)(null);return(0,i.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,i.jsx)(n,{items:a.slice(0,1),getContainer:()=>e.current??window}),(0,i.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,i.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})}function s(){let e=(0,r.useRef)(null);return(0,i.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,i.jsx)(n,{items:a,getContainer:()=>e.current??window,offsetTop:32}),(0,i.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,i.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})}function c(){let e=(0,r.useRef)(null);return(0,i.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,i.jsx)(n,{items:a,getContainer:()=>e.current??window,bounds:16}),(0,i.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,i.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})}function l(){let e=(0,r.useRef)(null);return(0,i.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,i.jsx)(n,{items:a,getContainer:()=>e.current??window,targetOffset:32}),(0,i.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,i.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})}function u(){let e=(0,r.useRef)(null),t=[`horizontal`,`vertical`],[o,s]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`direction`,` `,(0,i.jsx)(`select`,{value:o,onChange:e=>s(Number(e.target.value)),children:t.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,i.jsx)(n,{items:a,getContainer:()=>e.current??window,direction:t[o]}),(0,i.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,i.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})]})}function d(){let e=(0,r.useRef)(null),[t,o]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:t,onChange:e=>o(e.target.checked)}),` `,`affix`]}),(0,i.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,i.jsx)(n,{items:a,getContainer:()=>e.current??window,affix:t}),(0,i.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,i.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})]})}function f(){let e=(0,r.useRef)(null);return(0,i.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,i.jsx)(n,{items:a,getContainer:()=>e.current??window}),(0,i.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,i.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})}function p(){let e=(0,r.useRef)(null),[t,o]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:t,onChange:e=>o(e.target.checked)}),` `,`replace`]}),(0,i.jsxs)(`div`,{ref:e,style:{height:150,overflow:`auto`},children:[(0,i.jsx)(n,{items:a,getContainer:()=>e.current??window,replace:t}),(0,i.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,i.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]})]})}function m(){let[e,t]=(0,r.useState)(``),o=(0,r.useRef)(null);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`div`,{ref:o,style:{height:150,overflow:`auto`},children:[(0,i.jsx)(n,{items:a,getContainer:()=>o.current??window,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,i.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function h(){let[e,t]=(0,r.useState)(``),o=(0,r.useRef)(null);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`div`,{ref:o,style:{height:150,overflow:`auto`},children:[(0,i.jsx)(n,{items:a,getContainer:()=>o.current??window,onClick:(e,n)=>t(n.href)}),(0,i.jsx)(`section`,{id:`prop-aurora`,style:{height:160},children:`Aurora`}),(0,i.jsx)(`section`,{id:`prop-orion`,style:{height:160},children:`Orion`})]}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var g=[{prop:`items`,Demo:o,code:`import { useRef } from 'react';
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
}`},{prop:`offsetTop`,Demo:s,code:`import { useRef } from 'react';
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
}`},{prop:`bounds`,Demo:c,code:`import { useRef } from 'react';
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
}`},{prop:`targetOffset`,Demo:l,code:`import { useRef } from 'react';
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
}`},{prop:`direction`,Demo:u,code:`import { useState, useRef } from 'react';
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
}`},{prop:`affix`,Demo:d,code:`import { useState, useRef } from 'react';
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
}`},{prop:`getContainer`,Demo:f,code:`import { useRef } from 'react';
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
}`},{prop:`replace`,Demo:p,code:`import { useState, useRef } from 'react';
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
}`},{prop:`onChange`,Demo:m,code:`import { useState, useRef } from 'react';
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
}`},{prop:`onClick`,Demo:h,code:`import { useState, useRef } from 'react';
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
}`}];export{g as default};