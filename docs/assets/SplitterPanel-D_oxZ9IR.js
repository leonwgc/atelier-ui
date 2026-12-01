import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{D as n,O as r}from"./index-SovvIJ42.js";var i=e(),a=t();function o(){return(0,a.jsxs)(n,{children:[(0,a.jsx)(r,{size:`35%`,children:`Aurora Studio`}),(0,a.jsx)(r,{children:`Orion`})]})}function s(){return(0,a.jsxs)(n,{children:[(0,a.jsx)(r,{defaultSize:`30%`,children:`Aurora Studio`}),(0,a.jsx)(r,{children:`Orion`})]})}function c(){return(0,a.jsxs)(n,{children:[(0,a.jsx)(r,{min:`30%`,children:`Aurora Studio`}),(0,a.jsx)(r,{children:`Orion`})]})}function l(){return(0,a.jsxs)(n,{children:[(0,a.jsx)(r,{max:`65%`,children:`Aurora Studio`}),(0,a.jsx)(r,{children:`Orion`})]})}function u(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(`label`,{children:[(0,a.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`resizable`]}),(0,a.jsxs)(n,{children:[(0,a.jsx)(r,{resizable:e,children:`Aurora Studio`}),(0,a.jsx)(r,{children:`Orion`})]})]})}function d(){return(0,a.jsxs)(n,{children:[(0,a.jsx)(r,{collapsible:!0,children:`Aurora Studio`}),(0,a.jsx)(r,{children:`Orion`})]})}function f(){return(0,a.jsxs)(n,{children:[(0,a.jsx)(r,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})}),(0,a.jsx)(r,{children:`Orion`})]})}var p=[{prop:`size`,Demo:o,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function SizeExample() {
  return (
    <Splitter>
      <SplitterPanel size="35%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`},{prop:`defaultSize`,Demo:s,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function DefaultSizeExample() {
  return (
    <Splitter>
      <SplitterPanel defaultSize="30%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`},{prop:`min`,Demo:c,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function MinExample() {
  return (
    <Splitter>
      <SplitterPanel min="30%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`},{prop:`max`,Demo:l,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function MaxExample() {
  return (
    <Splitter>
      <SplitterPanel max="65%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`},{prop:`resizable`,Demo:u,code:`import { useState } from 'react';
import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function ResizableExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        resizable
      </label>
      <Splitter>
        <SplitterPanel resizable={enabled}>Aurora Studio</SplitterPanel>
        <SplitterPanel>Orion</SplitterPanel>
      </Splitter>
    </>
  );
}`},{prop:`collapsible`,Demo:d,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function CollapsibleExample() {
  return (
    <Splitter>
      <SplitterPanel collapsible>Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`},{prop:`children`,Demo:f,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function ChildrenExample() {
  return (
    <Splitter>
      <SplitterPanel>
        <strong>Aurora Studio</strong>
      </SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`}];export{p as default};