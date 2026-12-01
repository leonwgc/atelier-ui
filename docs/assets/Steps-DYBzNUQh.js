import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{Ft as r,ln as i}from"./index-DklxuPHj.js";var a=e(),o=t(),s=[{title:`Draft`},{title:`Review`},{title:`Publish`}];function c(){return(0,o.jsx)(r,{items:s.slice(0,2).reverse()})}function l(){let[e,t]=(0,a.useState)(1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{type:`button`,onClick:()=>t(0),children:`Reset`}),(0,o.jsx)(r,{items:s,onChange:t,current:e})]})}function u(){let e=[`vertical`,`horizontal`],[t,i]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{className:`prop-demo__choice`,label:`direction`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>i(Number(e))}),(0,o.jsx)(r,{items:s,direction:e[t]})]})}function d(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{items:s,onChange:e=>t(JSON.stringify(e))}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var f=[{prop:`items`,Demo:c,code:`import { Steps } from 'atelier-ui/steps';

const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];

export default function ItemsExample() {
  return <Steps items={items.slice(0, 2).reverse()} />;
}`},{prop:`current`,Demo:l,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
import { Steps } from 'atelier-ui/steps';

const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];

export default function CurrentExample() {
  const [value, setValue] = useState(1);
  return (
    <>
      <Button type="button" onClick={() => setValue(0)}>
        Reset
      </Button>
      <Steps items={items} onChange={setValue} current={value} />
    </>
  );
}`},{prop:`direction`,Demo:u,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Steps } from 'atelier-ui/steps';

const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];

export default function DirectionExample() {
  const choices = ['vertical', 'horizontal'] as const;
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
      <Steps items={items} direction={choices[choice]} />
    </>
  );
}`},{prop:`onChange`,Demo:d,code:`import { useState } from 'react';
import { Steps } from 'atelier-ui/steps';

const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Steps items={items} onChange={(value) => setResult(JSON.stringify(value))} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`}];export{f as default};