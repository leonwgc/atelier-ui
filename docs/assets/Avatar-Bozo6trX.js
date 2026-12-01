import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Jt as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%22120%22%20height%3D%2280%22%20fill%3D%22%23685cf6%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2240%22%20r%3D%2224%22%20fill%3D%22%23f0efff%22%2F%3E%3C%2Fsvg%3E`;function o(){return(0,i.jsx)(n,{name:`Luna Chen`,src:a})}function s(){return(0,i.jsx)(n,{name:`Luna Chen`,alt:`Luna Chen`})}function c(){return(0,i.jsx)(n,{name:`Alex Rivera`})}function l(){let e=[`lg`,`sm`,`md`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`size`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{name:`Luna Chen`,size:e[t]})]})}var u=[{prop:`src`,Demo:o,code:`import { Avatar } from 'atelier-ui/avatar';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function SrcExample() {
  return <Avatar name="Luna Chen" src={swatch} />;
}`},{prop:`alt`,Demo:s,code:`import { Avatar } from 'atelier-ui/avatar';

export default function AltExample() {
  return <Avatar name="Luna Chen" alt="Luna Chen" />;
}`},{prop:`name`,Demo:c,code:`import { Avatar } from 'atelier-ui/avatar';

export default function NameExample() {
  return <Avatar name="Alex Rivera" />;
}`},{prop:`size`,Demo:l,code:`import { useState } from 'react';
import { Avatar } from 'atelier-ui/avatar';

export default function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Avatar name="Luna Chen" size={choices[choice]} />
    </>
  );
}`}];export{u as default};