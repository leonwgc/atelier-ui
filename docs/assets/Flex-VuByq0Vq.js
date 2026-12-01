import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{gt as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`vertical`]}),(0,i.jsxs)(n,{vertical:e,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})]})}function o(){return(0,i.jsxs)(n,{gap:24,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})}function s(){return(0,i.jsxs)(n,{style:{minHeight:80},align:`flex-end`,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})}function c(){return(0,i.jsxs)(n,{justify:`space-between`,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})}function l(){let[e,t]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`wrap`]}),(0,i.jsx)(`div`,{style:{maxWidth:100},children:(0,i.jsxs)(n,{wrap:e,children:[(0,i.jsx)(`span`,{children:`Aurora`}),(0,i.jsx)(`span`,{children:`Orion`}),(0,i.jsx)(`span`,{children:`Vega`})]})})]})}function u(){return(0,i.jsx)(n,{children:(0,i.jsx)(`strong`,{children:`Aurora Studio`})})}var d=[{prop:`vertical`,Demo:a,code:`import { useState } from 'react';
import { Flex } from 'atelier-ui/flex';

export default function VerticalExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        vertical
      </label>
      <Flex vertical={enabled}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Flex>
    </>
  );
}`},{prop:`gap`,Demo:o,code:`import { Flex } from 'atelier-ui/flex';

export default function GapExample() {
  return (
    <Flex gap={24}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Flex>
  );
}`},{prop:`align`,Demo:s,code:`import { Flex } from 'atelier-ui/flex';

export default function AlignExample() {
  return (
    <Flex style={{ minHeight: 80 }} align="flex-end">
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Flex>
  );
}`},{prop:`justify`,Demo:c,code:`import { Flex } from 'atelier-ui/flex';

export default function JustifyExample() {
  return (
    <Flex justify="space-between">
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Flex>
  );
}`},{prop:`wrap`,Demo:l,code:`import { useState } from 'react';
import { Flex } from 'atelier-ui/flex';

export default function WrapExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        wrap
      </label>
      <div style={{ maxWidth: 100 }}>
        <Flex wrap={enabled}>
          <span>Aurora</span>
          <span>Orion</span>
          <span>Vega</span>
        </Flex>
      </div>
    </>
  );
}`},{prop:`children`,Demo:u,code:`import { Flex } from 'atelier-ui/flex';

export default function ChildrenExample() {
  return (
    <Flex>
      <strong>Aurora Studio</strong>
    </Flex>
  );
}`}];export{d as default};