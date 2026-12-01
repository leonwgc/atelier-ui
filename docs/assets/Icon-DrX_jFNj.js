import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{St as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let e=[`check`,`search`,`plus`,`close`,`arrow-right`,`info`,`more`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`name`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{name:e[t]})]})}function o(){return(0,i.jsx)(n,{name:`search`,size:32})}function s(){return(0,i.jsx)(n,{name:`search`,title:`Project settings`})}function c(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,i.jsx)(n,{name:`search`,className:`studio-accent`})]})}var l=[{prop:`name`,Demo:a,code:`import { useState } from 'react';
import { Icon } from 'atelier-ui/icon';

export default function NameExample() {
  const choices = ['check', 'search', 'plus', 'close', 'arrow-right', 'info', 'more'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        name{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Icon name={choices[choice]} />
    </>
  );
}`},{prop:`size`,Demo:o,code:`import { Icon } from 'atelier-ui/icon';

export default function SizeExample() {
  return <Icon name="search" size={32} />;
}`},{prop:`title`,Demo:s,code:`import { Icon } from 'atelier-ui/icon';

export default function TitleExample() {
  return <Icon name="search" title="Project settings" />;
}`},{prop:`className`,Demo:c,code:`import { Icon } from 'atelier-ui/icon';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Icon name="search" className="studio-accent" />
    </>
  );
}`}];export{l as default};