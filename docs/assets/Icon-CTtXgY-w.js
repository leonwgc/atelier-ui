import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{ut as r}from"./index-Ccf7y596.js";var i=e(),a=t();function o(){let e=[`check`,`search`,`plus`,`close`,`arrow-right`,`info`,`more`,`edit`,`copy`,`trash`,`home`,`folder`,`users`,`settings`,`chat`,`help`],[t,o]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{className:`prop-demo__choice`,label:`name`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>o(Number(e))}),(0,a.jsx)(r,{name:e[t]})]})}function s(){return(0,a.jsx)(r,{name:`search`,size:32})}function c(){return(0,a.jsx)(r,{name:`search`,title:`Project settings`})}function l(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,a.jsx)(r,{name:`search`,className:`studio-accent`})]})}function u(){return(0,a.jsx)(r,{title:`Activity`,size:28,children:(0,a.jsx)(`path`,{d:`M2 12h5l3-8 4 16 3-8h5`})})}var d=[{prop:`name`,Demo:o,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Icon } from 'atelier-ui/icon';

export default function NameExample() {
  const choices = ['check', 'search', 'plus', 'close', 'arrow-right', 'info', 'more', 'edit', 'copy', 'trash', 'home', 'folder', 'users', 'settings', 'chat', 'help'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="name"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Icon name={choices[choice]} />
    </>
  );
}`},{prop:`size`,Demo:s,code:`import { Icon } from 'atelier-ui/icon';

export default function SizeExample() {
  return <Icon name="search" size={32} />;
}`},{prop:`title`,Demo:c,code:`import { Icon } from 'atelier-ui/icon';

export default function TitleExample() {
  return <Icon name="search" title="Project settings" />;
}`},{prop:`className`,Demo:l,code:`import { Icon } from 'atelier-ui/icon';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Icon name="search" className="studio-accent" />
    </>
  );
}`},{prop:`children`,Demo:u,code:`import { Icon } from 'atelier-ui/icon';

export default function ChildrenExample() {
  return <Icon title="Activity" size={28}><path d="M2 12h5l3-8 4 16 3-8h5" /></Icon>;
}`}];export{d as default};