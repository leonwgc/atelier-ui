import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Select-K7f_PJyY.js";import{gt as r}from"./index-Ccf7y596.js";var i=e(),a=t(),o=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%22120%22%20height%3D%2280%22%20fill%3D%22%23685cf6%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2240%22%20r%3D%2224%22%20fill%3D%22%23f0efff%22%2F%3E%3C%2Fsvg%3E`;function s(){return(0,a.jsx)(r,{src:o.replace(`685cf6`,`27816a`),alt:`Violet swatch`,width:120})}function c(){return(0,a.jsx)(r,{src:o,alt:`Violet studio logo`,width:120})}function l(){return(0,a.jsx)(r,{src:o,alt:`Violet swatch`,width:120,preview:!1})}function u(){return(0,a.jsx)(r,{src:`data:image/png;base64,AA==`,alt:`Violet swatch`,width:120,fallback:o})}function d(){return(0,a.jsx)(r,{src:o,alt:`Violet swatch`,width:120,placeholder:(0,a.jsx)(`span`,{children:`Loading…`})})}function f(){let e=[`contain`,`-moz-initial`,`inherit`,`initial`,`revert`,`revert-layer`,`unset`,`none`,`cover`,`fill`,`scale-down`],[t,s]=(0,i.useState)(0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{className:`prop-demo__choice`,label:`fit`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>s(Number(e))}),(0,a.jsx)(r,{src:o,alt:`Violet swatch`,width:100,height:100,fit:e[t]})]})}function p(){return(0,a.jsx)(r,{src:o,alt:`Violet swatch`,width:120,rounded:24})}function m(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{src:o,alt:`Violet swatch`,width:120,onPreviewOpen:()=>t(`onPreviewOpen`)}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function h(){return(0,a.jsx)(r,{src:o,alt:`Violet swatch`,width:320})}function g(){return(0,a.jsx)(r,{src:o,alt:`Violet swatch`,width:120,height:96})}var _=[{prop:`src`,Demo:s,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function SrcExample() {
  return <Image src={swatch.replace('685cf6', '27816a')} alt="Violet swatch" width={120} />;
}`},{prop:`alt`,Demo:c,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function AltExample() {
  return <Image src={swatch} alt="Violet studio logo" width={120} />;
}`},{prop:`preview`,Demo:l,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function PreviewExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} preview={false} />;
}`},{prop:`fallback`,Demo:u,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function FallbackExample() {
  return <Image src="data:image/png;base64,AA==" alt="Violet swatch" width={120} fallback={swatch} />;
}`},{prop:`placeholder`,Demo:d,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function PlaceholderExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} placeholder={<span>Loading…</span>} />;
}`},{prop:`fit`,Demo:f,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function FitExample() {
  const choices = [
    'contain',
    '-moz-initial',
    'inherit',
    'initial',
    'revert',
    'revert-layer',
    'unset',
    'none',
    'cover',
    'fill',
    'scale-down',
  ] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="fit"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Image src={swatch} alt="Violet swatch" width={100} height={100} fit={choices[choice]} />
    </>
  );
}`},{prop:`rounded`,Demo:p,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function RoundedExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} rounded={24} />;
}`},{prop:`onPreviewOpen`,Demo:m,code:`import { useState } from 'react';
import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function OnPreviewOpenExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <Image src={swatch} alt="Violet swatch" width={120} onPreviewOpen={() => setResult('onPreviewOpen')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`width`,Demo:h,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function WidthExample() {
  return <Image src={swatch} alt="Violet swatch" width={320} />;
}`},{prop:`height`,Demo:g,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function HeightExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} height={96} />;
}`}];export{_ as default};