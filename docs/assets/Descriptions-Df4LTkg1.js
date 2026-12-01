import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{It as n}from"./index-DP0TTGnL.js";var r=e(),i=t(),a=[{key:`name`,label:`Project`,children:`Aurora`},{key:`owner`,label:`Owner`,children:`Luna`}];function o(){return(0,i.jsx)(n,{items:a,title:`Project settings`})}function s(){return(0,i.jsx)(n,{items:a.slice(0,2).reverse()})}function c(){return(0,i.jsx)(n,{items:a,column:1})}function l(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`bordered`]}),(0,i.jsx)(n,{items:a,bordered:e})]})}var u=[{prop:`title`,Demo:o,code:`import { Descriptions } from 'atelier-ui/descriptions';

const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];

export default function TitleExample() {
  return <Descriptions items={items} title="Project settings" />;
}`},{prop:`items`,Demo:s,code:`import { Descriptions } from 'atelier-ui/descriptions';

const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];

export default function ItemsExample() {
  return <Descriptions items={items.slice(0, 2).reverse()} />;
}`},{prop:`column`,Demo:c,code:`import { Descriptions } from 'atelier-ui/descriptions';

const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];

export default function ColumnExample() {
  return <Descriptions items={items} column={1} />;
}`},{prop:`bordered`,Demo:l,code:`import { useState } from 'react';
import { Descriptions } from 'atelier-ui/descriptions';

const items = [
  { key: 'name', label: 'Project', children: 'Aurora' },
  { key: 'owner', label: 'Owner', children: 'Luna' },
];

export default function BorderedExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        bordered
      </label>
      <Descriptions items={items} bordered={enabled} />
    </>
  );
}`}];export{u as default};