import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{L as a}from"./index-Ccf7y596.js";var o=e(),s=t(),c=[`Aurora`,`Orion`,`Vega`];function l(){return(0,s.jsxs)(a,{children:[(0,s.jsx)(`span`,{children:`Aurora`}),(0,s.jsx)(`span`,{children:`Orion`}),(0,s.jsx)(`span`,{children:`Vega`})]})}function u(){return(0,s.jsx)(a,{items:[`Design`,`Review`,`Publish`]})}function d(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`autoplay`}),(0,s.jsx)(a,{items:c,autoplay:e})]})}function f(){return(0,s.jsx)(a,{items:c,autoplay:!0,autoplaySpeed:1200})}function p(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`pauseOnHover`}),(0,s.jsx)(a,{items:c,autoplay:!0,pauseOnHover:e})]})}function m(){let e=[`fade`,`slide`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`effect`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{items:c,effect:e[t]})]})}function h(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`dots`}),(0,s.jsx)(a,{items:c,dots:e})]})}function g(){let e=[`left`,`top`,`bottom`,`right`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`dotPosition`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{items:c,dotPosition:e[t]})]})}function _(){let[e,t]=(0,o.useState)(!0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`arrows`}),(0,s.jsx)(a,{items:c,arrows:e})]})}function v(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`infinite`}),(0,s.jsx)(a,{items:c,infinite:e})]})}function y(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`draggable`}),(0,s.jsx)(a,{items:c,draggable:e})]})}function b(){return(0,s.jsx)(a,{items:c,speed:900})}function x(){let[e,t]=(0,o.useState)(1);return(0,s.jsx)(a,{items:c,onChange:t,current:e})}function S(){return(0,s.jsx)(a,{items:c,defaultCurrent:1})}function C(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{items:c,onChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function w(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{items:c,beforeChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function T(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{items:c,afterChange:e=>t(JSON.stringify(e))}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function E(){return(0,s.jsx)(a,{items:c,aspectRatio:2.5})}function D(){return(0,s.jsx)(a,{items:c,label:`Workspace`})}function O(){let e=(0,o.useRef)(null);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(n,{type:`button`,onClick:()=>e.current?.next(),children:`→`}),(0,s.jsx)(a,{items:c,ref:e})]})}var k=[{prop:`children`,Demo:l,code:`import { Carousel } from 'atelier-ui/carousel';

export default function ChildrenExample() {
  return (
    <Carousel>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Carousel>
  );
}`},{prop:`items`,Demo:u,code:`import { Carousel } from 'atelier-ui/carousel';

export default function ItemsExample() {
  return <Carousel items={['Design', 'Review', 'Publish']} />;
}`},{prop:`autoplay`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function AutoplayExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        autoplay
      </Checkbox>
      <Carousel items={items} autoplay={enabled} />
    </>
  );
}`},{prop:`autoplaySpeed`,Demo:f,code:`import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function AutoplaySpeedExample() {
  return <Carousel items={items} autoplay autoplaySpeed={1200} />;
}`},{prop:`pauseOnHover`,Demo:p,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function PauseOnHoverExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        pauseOnHover
      </Checkbox>
      <Carousel items={items} autoplay pauseOnHover={enabled} />
    </>
  );
}`},{prop:`effect`,Demo:m,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function EffectExample() {
  const choices = ['fade', 'slide'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="effect"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Carousel items={items} effect={choices[choice]} />
    </>
  );
}`},{prop:`dots`,Demo:h,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function DotsExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        dots
      </Checkbox>
      <Carousel items={items} dots={enabled} />
    </>
  );
}`},{prop:`dotPosition`,Demo:g,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function DotPositionExample() {
  const choices = ['left', 'top', 'bottom', 'right'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="dotPosition"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Carousel items={items} dotPosition={choices[choice]} />
    </>
  );
}`},{prop:`arrows`,Demo:_,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function ArrowsExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        arrows
      </Checkbox>
      <Carousel items={items} arrows={enabled} />
    </>
  );
}`},{prop:`infinite`,Demo:v,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function InfiniteExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        infinite
      </Checkbox>
      <Carousel items={items} infinite={enabled} />
    </>
  );
}`},{prop:`draggable`,Demo:y,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function DraggableExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        draggable
      </Checkbox>
      <Carousel items={items} draggable={enabled} />
    </>
  );
}`},{prop:`speed`,Demo:b,code:`import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function SpeedExample() {
  return <Carousel items={items} speed={900} />;
}`},{prop:`current`,Demo:x,code:`import { useState } from 'react';
import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function CurrentExample() {
  const [value, setValue] = useState(1);
  return <Carousel items={items} onChange={setValue} current={value} />;
}`},{prop:`defaultCurrent`,Demo:S,code:`import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function DefaultCurrentExample() {
  return <Carousel items={items} defaultCurrent={1} />;
}`},{prop:`onChange`,Demo:C,code:`import { useState } from 'react';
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
}`},{prop:`beforeChange`,Demo:w,code:`import { useState } from 'react';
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
}`},{prop:`afterChange`,Demo:T,code:`import { useState } from 'react';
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
}`},{prop:`aspectRatio`,Demo:E,code:`import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function AspectRatioExample() {
  return <Carousel items={items} aspectRatio={2.5} />;
}`},{prop:`label`,Demo:D,code:`import { Carousel } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function LabelExample() {
  return <Carousel items={items} label="Workspace" />;
}`},{prop:`ref`,Demo:O,code:`import { useRef } from 'react';
import { Button } from 'atelier-ui/button';
import { Carousel, type CarouselRef } from 'atelier-ui/carousel';

const items = ['Aurora', 'Orion', 'Vega'];

export default function RefExample() {
  const list = useRef<CarouselRef>(null);
  return (
    <>
      <Button type="button" onClick={() => list.current?.next()}>
        →
      </Button>
      <Carousel items={items} ref={list} />
    </>
  );
}`}];export{k as default};