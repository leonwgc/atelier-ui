import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Ft as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{title:`Draft`},{title:`Review`},{title:`Publish`}];function o(){return(0,i.jsx)(n,{items:a.slice(0,2).reverse()})}function s(){let[e,t]=(0,r.useState)(1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,onClick:()=>t(0),children:`Reset`}),(0,i.jsx)(n,{items:a,onChange:t,current:e})]})}function c(){let e=[`vertical`,`horizontal`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`direction`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{items:a,direction:e[t]})]})}function l(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{items:a,onChange:e=>t(JSON.stringify(e))}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}var u=[{prop:`items`,Demo:o,code:`import { Steps } from 'atelier-ui/steps';

const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];

export default function ItemsExample() {
  return <Steps items={items.slice(0, 2).reverse()} />;
}`},{prop:`current`,Demo:s,code:`import { useState } from 'react';
import { Steps } from 'atelier-ui/steps';

const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];

export default function CurrentExample() {
  const [value, setValue] = useState(1);
  return (
    <>
      <button type="button" onClick={() => setValue(0)}>
        Reset
      </button>
      <Steps items={items} onChange={setValue} current={value} />
    </>
  );
}`},{prop:`direction`,Demo:c,code:`import { useState } from 'react';
import { Steps } from 'atelier-ui/steps';

const items = [{ title: 'Draft' }, { title: 'Review' }, { title: 'Publish' }];

export default function DirectionExample() {
  const choices = ['vertical', 'horizontal'] as const;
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
      <Steps items={items} direction={choices[choice]} />
    </>
  );
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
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
}`}];export{u as default};