import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{ct as r}from"./index-Ccf7y596.js";var i=e(),a=t();function o(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`vertical`}),(0,a.jsxs)(r,{vertical:e,children:[(0,a.jsx)(`span`,{children:`Aurora`}),(0,a.jsx)(`span`,{children:`Orion`}),(0,a.jsx)(`span`,{children:`Vega`})]})]})}function s(){return(0,a.jsxs)(r,{gap:24,children:[(0,a.jsx)(`span`,{children:`Aurora`}),(0,a.jsx)(`span`,{children:`Orion`}),(0,a.jsx)(`span`,{children:`Vega`})]})}function c(){return(0,a.jsxs)(r,{style:{minHeight:80},align:`flex-end`,children:[(0,a.jsx)(`span`,{children:`Aurora`}),(0,a.jsx)(`span`,{children:`Orion`}),(0,a.jsx)(`span`,{children:`Vega`})]})}function l(){return(0,a.jsxs)(r,{justify:`space-between`,children:[(0,a.jsx)(`span`,{children:`Aurora`}),(0,a.jsx)(`span`,{children:`Orion`}),(0,a.jsx)(`span`,{children:`Vega`})]})}function u(){let[e,t]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`wrap`}),(0,a.jsx)(`div`,{style:{maxWidth:100},children:(0,a.jsxs)(r,{wrap:e,children:[(0,a.jsx)(`span`,{children:`Aurora`}),(0,a.jsx)(`span`,{children:`Orion`}),(0,a.jsx)(`span`,{children:`Vega`})]})})]})}function d(){return(0,a.jsx)(r,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}var f=[{prop:`vertical`,Demo:o,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Flex } from 'atelier-ui/flex';

export default function VerticalExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        vertical
      </Checkbox>
      <Flex vertical={enabled}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Flex>
    </>
  );
}`},{prop:`gap`,Demo:s,code:`import { Flex } from 'atelier-ui/flex';

export default function GapExample() {
  return (
    <Flex gap={24}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Flex>
  );
}`},{prop:`align`,Demo:c,code:`import { Flex } from 'atelier-ui/flex';

export default function AlignExample() {
  return (
    <Flex style={{ minHeight: 80 }} align="flex-end">
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Flex>
  );
}`},{prop:`justify`,Demo:l,code:`import { Flex } from 'atelier-ui/flex';

export default function JustifyExample() {
  return (
    <Flex justify="space-between">
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Flex>
  );
}`},{prop:`wrap`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Flex } from 'atelier-ui/flex';

export default function WrapExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        wrap
      </Checkbox>
      <div style={{ maxWidth: 100 }}>
        <Flex wrap={enabled}>
          <span>Aurora</span>
          <span>Orion</span>
          <span>Vega</span>
        </Flex>
      </div>
    </>
  );
}`},{prop:`children`,Demo:d,code:`import { Flex } from 'atelier-ui/flex';

export default function ChildrenExample() {
  return (
    <Flex>
      <strong>Aurora Studio</strong>
    </Flex>
  );
}`}];export{f as default};