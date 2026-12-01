import{n as e,t}from"./jsx-runtime-CYGnTMa3.js";import{t as n}from"./Select-NaKR51CS.js";import{Jt as r}from"./index-DklxuPHj.js";var i=e(),a=t(),o=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%22120%22%20height%3D%2280%22%20fill%3D%22%23685cf6%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2240%22%20r%3D%2224%22%20fill%3D%22%23f0efff%22%2F%3E%3C%2Fsvg%3E`;function s(){return(0,a.jsx)(r,{name:`Luna Chen`,src:o})}function c(){return(0,a.jsx)(r,{name:`Luna Chen`,alt:`Luna Chen`})}function l(){return(0,a.jsx)(r,{name:`Alex Rivera`})}function u(){let e=[`lg`,`sm`,`md`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>o(Number(e))}),(0,a.jsx)(r,{name:`Luna Chen`,size:e[t]})]})}var d=[{prop:`src`,Demo:s,code:`import { Avatar } from 'atelier-ui/avatar';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function SrcExample() {
  return <Avatar name="Luna Chen" src={swatch} />;
}`},{prop:`alt`,Demo:c,code:`import { Avatar } from 'atelier-ui/avatar';

export default function AltExample() {
  return <Avatar name="Luna Chen" alt="Luna Chen" />;
}`},{prop:`name`,Demo:l,code:`import { Avatar } from 'atelier-ui/avatar';

export default function NameExample() {
  return <Avatar name="Alex Rivera" />;
}`},{prop:`size`,Demo:u,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Avatar } from 'atelier-ui/avatar';

export default function SizeExample() {
  const choices = ['lg', 'sm', 'md'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Avatar name="Luna Chen" size={choices[choice]} />
    </>
  );
}`}];export{d as default};