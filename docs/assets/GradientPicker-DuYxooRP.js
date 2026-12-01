import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{V as n}from"./index-Ccf7y596.js";var r=e(),i=t(),{Gradient:a}=n,o={angle:45,stops:[{color:`#e06948`,percent:0},{color:`#7566cb`,percent:100}]};function s(){let[e,t]=(0,r.useState)(o);return(0,i.jsx)(a,{value:e,onChange:t})}function c(){return(0,i.jsx)(a,{defaultValue:o})}function l(){let[e,t]=(0,r.useState)(o);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(a,{defaultValue:o,onChange:t}),(0,i.jsxs)(`output`,{"aria-live":`polite`,children:[e.angle,`° · `,e.stops.length,` color stops`]})]})}function u(){return(0,i.jsx)(a,{disabled:!0})}function d(){return(0,i.jsx)(a,{label:`Banner gradient`})}var f=[{prop:`value`,Demo:s,code:`import { useState } from 'react';
import { ColorPicker, type GradientColor } from 'atelier-ui/color-picker';

const { Gradient } = ColorPicker;

const sunset: GradientColor = { angle: 45, stops: [{ color: '#e06948', percent: 0 }, { color: '#7566cb', percent: 100 }] };

export default function ValueExample() {
  const [gradient, setGradient] = useState(sunset);
  return <Gradient value={gradient} onChange={setGradient} />;
}`},{prop:`defaultValue`,Demo:c,code:`import { ColorPicker, type GradientColor } from 'atelier-ui/color-picker';

const { Gradient } = ColorPicker;

const sunset: GradientColor = { angle: 45, stops: [{ color: '#e06948', percent: 0 }, { color: '#7566cb', percent: 100 }] };

export default function DefaultValueExample() {
  return <Gradient defaultValue={sunset} />;
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { ColorPicker, type GradientColor } from 'atelier-ui/color-picker';

const { Gradient } = ColorPicker;

const sunset: GradientColor = { angle: 45, stops: [{ color: '#e06948', percent: 0 }, { color: '#7566cb', percent: 100 }] };

export default function OnChangeExample() {
  const [gradient, setGradient] = useState(sunset);
  return <>
    <Gradient defaultValue={sunset} onChange={setGradient} />
    <output aria-live="polite">{gradient.angle}° · {gradient.stops.length} color stops</output>
  </>;
}`},{prop:`disabled`,Demo:u,code:`import { ColorPicker } from 'atelier-ui/color-picker';

const { Gradient } = ColorPicker;

export default function DisabledExample() {
  return <Gradient disabled />;
}`},{prop:`label`,Demo:d,code:`import { ColorPicker } from 'atelier-ui/color-picker';

const { Gradient } = ColorPicker;

export default function LabelExample() {
  return <Gradient label="Banner gradient" />;
}`}];export{f as default};