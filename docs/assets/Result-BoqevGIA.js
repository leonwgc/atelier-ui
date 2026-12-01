import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{U as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){let e=[`success`,`error`,`warning`,`info`,`404`,`500`],[t,n]=(0,a.useState)(0);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,o.jsx)(i,{title:`Published`,status:e[t]})]})}function c(){return(0,o.jsx)(i,{title:`Project settings`})}function l(){return(0,o.jsx)(i,{title:`Published`,subTitle:`Your changes are live`})}function u(){return(0,o.jsx)(i,{title:`Published`,extra:(0,o.jsx)(n,{type:`button`,children:`Details`})})}var d=[{prop:`status`,Demo:s,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Result } from 'atelier-ui/result';

export default function StatusExample() {
  const choices = ['success', 'error', 'warning', 'info', '404', '500'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Result title="Published" status={choices[choice]} />
    </>
  );
}`},{prop:`title`,Demo:c,code:`import { Result } from 'atelier-ui/result';

export default function TitleExample() {
  return <Result title="Project settings" />;
}`},{prop:`subTitle`,Demo:l,code:`import { Result } from 'atelier-ui/result';

export default function SubTitleExample() {
  return <Result title="Published" subTitle="Your changes are live" />;
}`},{prop:`extra`,Demo:u,code:`import { Button } from 'atelier-ui/button';
import { Result } from 'atelier-ui/result';

export default function ExtraExample() {
  return <Result title="Published" extra={<Button type="button">Details</Button>} />;
}`}];export{d as default};