import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{K as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let e=[`success`,`error`,`warning`,`info`,`404`,`500`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{title:`Published`,status:e[t]})]})}function o(){return(0,i.jsx)(n,{title:`Project settings`})}function s(){return(0,i.jsx)(n,{title:`Published`,subTitle:`Your changes are live`})}function c(){return(0,i.jsx)(n,{title:`Published`,extra:(0,i.jsx)(`button`,{type:`button`,children:`Details`})})}var l=[{prop:`status`,Demo:a,code:`import { useState } from 'react';
import { Result } from 'atelier-ui/result';

export default function StatusExample() {
  const choices = ['success', 'error', 'warning', 'info', '404', '500'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        status{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Result title="Published" status={choices[choice]} />
    </>
  );
}`},{prop:`title`,Demo:o,code:`import { Result } from 'atelier-ui/result';

export default function TitleExample() {
  return <Result title="Project settings" />;
}`},{prop:`subTitle`,Demo:s,code:`import { Result } from 'atelier-ui/result';

export default function SubTitleExample() {
  return <Result title="Published" subTitle="Your changes are live" />;
}`},{prop:`extra`,Demo:c,code:`import { Result } from 'atelier-ui/result';

export default function ExtraExample() {
  return <Result title="Published" extra={<button type="button">Details</button>} />;
}`}];export{l as default};