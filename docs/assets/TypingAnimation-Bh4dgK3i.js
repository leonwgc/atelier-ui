import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{x as r}from"./index-Ccf7y596.js";var i=e(),a=t();function o(){return(0,a.jsx)(r,{words:[`Design`,`Review`,`Publish`]})}function s(){return(0,a.jsx)(r,{words:[`Aurora`,`Orion`,`Vega`],typeSpeed:180})}function c(){return(0,a.jsx)(r,{words:[`Aurora`,`Orion`,`Vega`],pauseDuration:200,deleteSpeed:120})}function l(){return(0,a.jsx)(r,{words:[`Aurora`,`Orion`,`Vega`],pauseDuration:300})}function u(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`loop`}),(0,a.jsx)(r,{words:[`Aurora`,`Orion`,`Vega`],loop:e})]})}function d(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:e,onChange:e=>t(e.target.checked),children:`cursor`}),(0,a.jsx)(r,{words:[`Aurora`,`Orion`,`Vega`],cursor:e})]})}var f=[{prop:`words`,Demo:o,code:`import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function WordsExample() {
  return <TypingAnimation words={['Design', 'Review', 'Publish']} />;
}`},{prop:`typeSpeed`,Demo:s,code:`import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function TypeSpeedExample() {
  return <TypingAnimation words={['Aurora', 'Orion', 'Vega']} typeSpeed={180} />;
}`},{prop:`deleteSpeed`,Demo:c,code:`import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function DeleteSpeedExample() {
  return <TypingAnimation words={['Aurora', 'Orion', 'Vega']} pauseDuration={200} deleteSpeed={120} />;
}`},{prop:`pauseDuration`,Demo:l,code:`import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function PauseDurationExample() {
  return <TypingAnimation words={['Aurora', 'Orion', 'Vega']} pauseDuration={300} />;
}`},{prop:`loop`,Demo:u,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function LoopExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        loop
      </Checkbox>
      <TypingAnimation words={['Aurora', 'Orion', 'Vega']} loop={enabled} />
    </>
  );
}`},{prop:`cursor`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { TypingAnimation } from 'atelier-ui/typing-animation';

export default function CursorExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        cursor
      </Checkbox>
      <TypingAnimation words={['Aurora', 'Orion', 'Vega']} cursor={enabled} />
    </>
  );
}`}];export{f as default};