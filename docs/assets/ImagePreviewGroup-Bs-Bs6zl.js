import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{X as n,Y as r}from"./index-DP0TTGnL.js";var i=e(),a=t(),o=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%22120%22%20height%3D%2280%22%20fill%3D%22%23685cf6%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2240%22%20r%3D%2224%22%20fill%3D%22%23f0efff%22%2F%3E%3C%2Fsvg%3E`;function s(){return(0,a.jsx)(n,{items:[o,o.replace(`685cf6`,`27816a`)],children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{src:o,alt:`Violet`,width:80}),(0,a.jsx)(r,{src:o.replace(`685cf6`,`27816a`),alt:`Mint`,width:80})]})})}function c(){let[e,t]=(0,i.useState)(1);return(0,a.jsx)(n,{onChange:t,items:[o,o.replace(`685cf6`,`27816a`)],current:e,children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{src:o,alt:`Violet`,width:80}),(0,a.jsx)(r,{src:o.replace(`685cf6`,`27816a`),alt:`Mint`,width:80})]})})}function l(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{items:[o,o.replace(`685cf6`,`27816a`)],onChange:e=>t(JSON.stringify(e)),children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{src:o,alt:`Violet`,width:80}),(0,a.jsx)(r,{src:o.replace(`685cf6`,`27816a`),alt:`Mint`,width:80})]})}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function u(){let[e,t]=(0,i.useState)(!1);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,a.jsx)(n,{onVisibleChange:t,visible:e,children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{src:o,alt:`Violet`,width:80}),(0,a.jsx)(r,{src:o.replace(`685cf6`,`27816a`),alt:`Mint`,width:80})]})})]})}function d(){let[e,t]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{onVisibleChange:e=>t(JSON.stringify(e)),children:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{src:o,alt:`Violet`,width:80}),(0,a.jsx)(r,{src:o.replace(`685cf6`,`27816a`),alt:`Mint`,width:80})]})}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function f(){return(0,a.jsx)(n,{children:(0,a.jsx)(`strong`,{children:`Aurora Studio`})})}var p=[{prop:`items`,Demo:s,code:`import { ImagePreviewGroup, Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function ItemsExample() {
  return (
    <ImagePreviewGroup items={[swatch, swatch.replace('685cf6', '27816a')]}>
      <>
        <Image src={swatch} alt="Violet" width={80} />
        <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
      </>
    </ImagePreviewGroup>
  );
}`},{prop:`current`,Demo:c,code:`import { useState } from 'react';
import { ImagePreviewGroup, Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function CurrentExample() {
  const [value, setValue] = useState(1);
  return (
    <ImagePreviewGroup
      onChange={setValue}
      items={[swatch, swatch.replace('685cf6', '27816a')]}
      current={value}
    >
      <>
        <Image src={swatch} alt="Violet" width={80} />
        <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
      </>
    </ImagePreviewGroup>
  );
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
import { ImagePreviewGroup, Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function OnChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ImagePreviewGroup
        items={[swatch, swatch.replace('685cf6', '27816a')]}
        onChange={(value) => setResult(JSON.stringify(value))}
      >
        <>
          <Image src={swatch} alt="Violet" width={80} />
          <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
        </>
      </ImagePreviewGroup>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`visible`,Demo:u,code:`import { useState } from 'react';
import { ImagePreviewGroup, Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function VisibleExample() {
  const [shown, setShown] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </button>
      <ImagePreviewGroup onVisibleChange={setShown} visible={shown}>
        <>
          <Image src={swatch} alt="Violet" width={80} />
          <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
        </>
      </ImagePreviewGroup>
    </>
  );
}`},{prop:`onVisibleChange`,Demo:d,code:`import { useState } from 'react';
import { ImagePreviewGroup, Image } from 'atelier-ui/image';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function OnVisibleChangeExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <ImagePreviewGroup onVisibleChange={(value) => setResult(JSON.stringify(value))}>
        <>
          <Image src={swatch} alt="Violet" width={80} />
          <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
        </>
      </ImagePreviewGroup>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`children`,Demo:f,code:`import { ImagePreviewGroup } from 'atelier-ui/image';

export default function ChildrenExample() {
  return (
    <ImagePreviewGroup>
      <strong>Aurora Studio</strong>
    </ImagePreviewGroup>
  );
}`}];export{p as default};