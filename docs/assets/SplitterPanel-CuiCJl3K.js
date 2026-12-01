import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{E as r,T as i}from"./index-Ccf7y596.js";var a=e(),o=t();function s(){return(0,o.jsxs)(i,{children:[(0,o.jsx)(r,{size:`35%`,children:`Aurora Studio`}),(0,o.jsx)(r,{children:`Orion`})]})}function c(){return(0,o.jsxs)(i,{children:[(0,o.jsx)(r,{defaultSize:`30%`,children:`Aurora Studio`}),(0,o.jsx)(r,{children:`Orion`})]})}function l(){return(0,o.jsxs)(i,{children:[(0,o.jsx)(r,{min:`30%`,children:`Aurora Studio`}),(0,o.jsx)(r,{children:`Orion`})]})}function u(){return(0,o.jsxs)(i,{children:[(0,o.jsx)(r,{max:`65%`,children:`Aurora Studio`}),(0,o.jsx)(r,{children:`Orion`})]})}function d(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`resizable`}),(0,o.jsxs)(i,{children:[(0,o.jsx)(r,{resizable:e,children:`Aurora Studio`}),(0,o.jsx)(r,{children:`Orion`})]})]})}function f(){return(0,o.jsxs)(i,{children:[(0,o.jsx)(r,{collapsible:!0,children:`Aurora Studio`}),(0,o.jsx)(r,{children:`Orion`})]})}function p(){return(0,o.jsxs)(i,{children:[(0,o.jsx)(r,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})}),(0,o.jsx)(r,{children:`Orion`})]})}var m=[{prop:`size`,Demo:s,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function SizeExample() {
  return (
    <Splitter>
      <SplitterPanel size="35%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`},{prop:`defaultSize`,Demo:c,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function DefaultSizeExample() {
  return (
    <Splitter>
      <SplitterPanel defaultSize="30%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`},{prop:`min`,Demo:l,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function MinExample() {
  return (
    <Splitter>
      <SplitterPanel min="30%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`},{prop:`max`,Demo:u,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function MaxExample() {
  return (
    <Splitter>
      <SplitterPanel max="65%">Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`},{prop:`resizable`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function ResizableExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        resizable
      </Checkbox>
      <Splitter>
        <SplitterPanel resizable={enabled}>Aurora Studio</SplitterPanel>
        <SplitterPanel>Orion</SplitterPanel>
      </Splitter>
    </>
  );
}`},{prop:`collapsible`,Demo:f,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function CollapsibleExample() {
  return (
    <Splitter>
      <SplitterPanel collapsible>Aurora Studio</SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`},{prop:`children`,Demo:p,code:`import { SplitterPanel, Splitter } from 'atelier-ui/splitter';

export default function ChildrenExample() {
  return (
    <Splitter>
      <SplitterPanel>
        <strong>Aurora Studio</strong>
      </SplitterPanel>
      <SplitterPanel>Orion</SplitterPanel>
    </Splitter>
  );
}`}];export{m as default};