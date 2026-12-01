import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Y as n}from"./index-SovvIJ42.js";var r=e(),i=t(),a=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%22120%22%20height%3D%2280%22%20fill%3D%22%23685cf6%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2240%22%20r%3D%2224%22%20fill%3D%22%23f0efff%22%2F%3E%3C%2Fsvg%3E`;function o(){return(0,i.jsx)(n,{src:a.replace(`685cf6`,`27816a`),alt:`Violet swatch`,width:120})}function s(){return(0,i.jsx)(n,{src:a,alt:`Violet studio logo`,width:120})}function c(){return(0,i.jsx)(n,{src:a,alt:`Violet swatch`,width:120,preview:!1})}function l(){return(0,i.jsx)(n,{src:`data:image/png;base64,AA==`,alt:`Violet swatch`,width:120,fallback:a})}function u(){return(0,i.jsx)(n,{src:a,alt:`Violet swatch`,width:120,placeholder:(0,i.jsx)(`span`,{children:`Loading…`})})}function d(){let e=[`contain`,`-moz-initial`,`inherit`,`initial`,`revert`,`revert-layer`,`unset`,`none`,`cover`,`fill`,`scale-down`],[t,o]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`fit`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>o(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{src:a,alt:`Violet swatch`,width:100,height:100,fit:e[t]})]})}function f(){return(0,i.jsx)(n,{src:a,alt:`Violet swatch`,width:120,rounded:24})}function p(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{src:a,alt:`Violet swatch`,width:120,onPreviewOpen:()=>t(`onPreviewOpen`)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function m(){return(0,i.jsx)(n,{src:a,alt:`Violet swatch`,width:320})}function h(){return(0,i.jsx)(n,{src:a,alt:`Violet swatch`,width:120,height:96})}var g=[{prop:`src`,Demo:o,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function SrcExample() {
  return <Image src={swatch.replace('685cf6', '27816a')} alt="Violet swatch" width={120} />;
}`},{prop:`alt`,Demo:s,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function AltExample() {
  return <Image src={swatch} alt="Violet studio logo" width={120} />;
}`},{prop:`preview`,Demo:c,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function PreviewExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} preview={false} />;
}`},{prop:`fallback`,Demo:l,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function FallbackExample() {
  return <Image src="data:image/png;base64,AA==" alt="Violet swatch" width={120} fallback={swatch} />;
}`},{prop:`placeholder`,Demo:u,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function PlaceholderExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} placeholder={<span>Loading…</span>} />;
}`},{prop:`fit`,Demo:d,code:`import { useState } from 'react';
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
      <label>
        fit{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <Image src={swatch} alt="Violet swatch" width={100} height={100} fit={choices[choice]} />
    </>
  );
}`},{prop:`rounded`,Demo:f,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function RoundedExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} rounded={24} />;
}`},{prop:`onPreviewOpen`,Demo:p,code:`import { useState } from 'react';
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
}`},{prop:`width`,Demo:m,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function WidthExample() {
  return <Image src={swatch} alt="Violet swatch" width={320} />;
}`},{prop:`height`,Demo:h,code:`import { Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function HeightExample() {
  return <Image src={swatch} alt="Violet swatch" width={120} height={96} />;
}`}];export{g as default};