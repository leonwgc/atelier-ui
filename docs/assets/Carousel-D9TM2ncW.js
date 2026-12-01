import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{z as n}from"./index-SovvIJ42.js";var r=e(),i=t(),a=[`Aurora`,`Orion`,`Vega`];function o(){return(0,i.jsxs)(n,{children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})}function s(){return(0,i.jsx)(n,{items:[`Design`,`Review`,`Publish`]})}function c(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`autoplay`]}),(0,i.jsx)(n,{items:a,autoplay:e})]})}function l(){return(0,i.jsx)(n,{items:a,autoplay:!0,autoplaySpeed:1200})}function u(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`pauseOnHover`]}),(0,i.jsx)(n,{items:a,autoplay:!0,pauseOnHover:e})]})}function d(){let e=[`fade`,`slide`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`effect`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{items:a,effect:e[t]})]})}function f(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`dots`]}),(0,i.jsx)(n,{items:a,dots:e})]})}function p(){let e=[`left`,`top`,`bottom`,`right`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`dotPosition`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{items:a,dotPosition:e[t]})]})}function m(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`arrows`]}),(0,i.jsx)(n,{items:a,arrows:e})]})}function h(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`infinite`]}),(0,i.jsx)(n,{items:a,infinite:e})]})}function g(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`draggable`]}),(0,i.jsx)(n,{items:a,draggable:e})]})}function _(){return(0,i.jsx)(n,{items:a,speed:900})}function v(){let[e,t]=(0,r.useState)(1);return(0,i.jsx)(n,{items:a,onChange:t,current:e})}function y(){return(0,i.jsx)(n,{items:a,defaultCurrent:1})}function b(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function x(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,beforeChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function S(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,afterChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function C(){return(0,i.jsx)(n,{items:a,aspectRatio:2.5})}function w(){return(0,i.jsx)(n,{items:a,label:`Workspace`})}function T(){let e=(0,r.useRef)(null);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>e.current?.next(),children:`→`}),(0,i.jsx)(n,{items:a,ref:e})]})}var E=[{prop:`children`,Demo:o,code:`import { Carousel } from 'atelier-ui/carousel';

export default function ChildrenExample() {
  return (
    <Carousel>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Carousel>
  );
}`},{prop:`items`,Demo:s,code:`import { Carousel } from 'atelier-ui/carousel';

export default function ItemsExample() {
  return <Carousel items={['Design', 'Review', 'Publish']} />;
}`},{prop:`autoplay`,Demo:c,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function AutoplayExample() {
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
}`},{prop:`autoplaySpeed`,Demo:l,code:`import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function AutoplaySpeedExample() {
  return <Carousel items={items} autoplay autoplaySpeed={1200} />;
}`},{prop:`pauseOnHover`,Demo:u,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function PauseOnHoverExample() {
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
}`},{prop:`effect`,Demo:d,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function EffectExample() {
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
}`},{prop:`dots`,Demo:f,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function DotsExample() {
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
}`},{prop:`dotPosition`,Demo:p,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function DotPositionExample() {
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
}`},{prop:`arrows`,Demo:m,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function ArrowsExample() {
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
}`},{prop:`infinite`,Demo:h,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function InfiniteExample() {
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
}`},{prop:`draggable`,Demo:g,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function DraggableExample() {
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
}`},{prop:`speed`,Demo:_,code:`import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function SpeedExample() {
  return <Carousel items={items} speed={900} />;
}`},{prop:`current`,Demo:v,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function CurrentExample() {
  const [value, setValue] = useState(1);
  return <Carousel items={items} onChange={setValue} current={value} />;
}`},{prop:`defaultCurrent`,Demo:y,code:`import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function DefaultCurrentExample() {
  return <Carousel items={items} defaultCurrent={1} />;
}`},{prop:`onChange`,Demo:b,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Carousel items={items} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`beforeChange`,Demo:x,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function BeforeChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Carousel items={items} beforeChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`afterChange`,Demo:S,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function AfterChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Carousel items={items} afterChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`aspectRatio`,Demo:C,code:`import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function AspectRatioExample() {
  return <Carousel items={items} aspectRatio={2.5} />;
}`},{prop:`label`,Demo:w,code:`import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function LabelExample() {
  return <Carousel items={items} label="Workspace" />;
}`},{prop:`ref`,Demo:T,code:`import { useRef } from 'react';
import { Carousel, type CarouselRef } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function RefExample() {
  const list = useRef<CarouselRef>(null);
  return (
    <>
      <button type="button" onClick={() => list.current?.next()}>
        →
      </button>
      <Carousel items={items} ref={list} />
    </>
  );
}`}];export{E as default};