import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{St as r}from"./index-Ccf7y596.js";var i=e(),a=t(),o=[{key:`name`,label:`Project`,children:`Aurora`},{key:`owner`,label:`Owner`,children:`Luna`}];function s(){return(0,a.jsx)(r,{items:o,title:`Project settings`})}function c(){return(0,a.jsx)(r,{items:o.slice(0,2).reverse()})}function l(){return(0,a.jsx)(r,{items:o,column:1})}function u(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`bordered`}),(0,a.jsx)(r,{items:o,bordered:e})]})}var d=[{prop:`title`,Demo:s,code:`import { Descriptions } from 'atelier-ui/descriptions';

const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];

export default function TitleExample() {
  return <Descriptions items={items} title="Project settings" />;
}`},{prop:`items`,Demo:c,code:`import { Descriptions } from 'atelier-ui/descriptions';

const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];

export default function ItemsExample() {
  return <Descriptions items={items.slice(0, 2).reverse()} />;
}`},{prop:`column`,Demo:l,code:`import { Descriptions } from 'atelier-ui/descriptions';

const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];

export default function ColumnExample() {
  return <Descriptions items={items} column={1} />;
}`},{prop:`bordered`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Descriptions } from 'atelier-ui/descriptions';

const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];

export default function BorderedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        bordered
      </Checkbox>
      <Descriptions items={items} bordered={enabled} />
    </>
  );
}`}];export{d as default};