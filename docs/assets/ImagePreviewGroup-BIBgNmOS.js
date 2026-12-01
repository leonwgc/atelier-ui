import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{_t as r,gt as i}from"./index-Ccf7y596.js";var a=e(),o=t(),s=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%22120%22%20height%3D%2280%22%20fill%3D%22%23685cf6%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2240%22%20r%3D%2224%22%20fill%3D%22%23f0efff%22%2F%3E%3C%2Fsvg%3E`;function c(){return(0,o.jsx)(r,{items:[s,s.replace(`685cf6`,`27816a`)],children:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{src:s,alt:`Violet`,width:80}),(0,o.jsx)(i,{src:s.replace(`685cf6`,`27816a`),alt:`Mint`,width:80})]})})}function l(){let[e,t]=(0,a.useState)(1);return(0,o.jsx)(r,{onChange:t,items:[s,s.replace(`685cf6`,`27816a`)],current:e,children:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{src:s,alt:`Violet`,width:80}),(0,o.jsx)(i,{src:s.replace(`685cf6`,`27816a`),alt:`Mint`,width:80})]})})}function u(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{items:[s,s.replace(`685cf6`,`27816a`)],onChange:e=>t(JSON.stringify(e)),children:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{src:s,alt:`Violet`,width:80}),(0,o.jsx)(i,{src:s.replace(`685cf6`,`27816a`),alt:`Mint`,width:80})]})}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function d(){let[e,t]=(0,a.useState)(!1);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(n,{type:`button`,onClick:()=>t(e=>!e),children:`Open / close`}),(0,o.jsx)(r,{onVisibleChange:t,visible:e,children:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{src:s,alt:`Violet`,width:80}),(0,o.jsx)(i,{src:s.replace(`685cf6`,`27816a`),alt:`Mint`,width:80})]})})]})}function f(){let[e,t]=(0,a.useState)(``);return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(r,{onVisibleChange:e=>t(JSON.stringify(e)),children:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(i,{src:s,alt:`Violet`,width:80}),(0,o.jsx)(i,{src:s.replace(`685cf6`,`27816a`),alt:`Mint`,width:80})]})}),(0,o.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function p(){return(0,o.jsx)(r,{children:(0,o.jsx)(`strong`,{children:`Aurora Studio`})})}var m=[{prop:`items`,Demo:c,code:`import { ImagePreviewGroup, Image } from 'atelier-ui/image';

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
}`},{prop:`current`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`onChange`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`visible`,Demo:d,code:`import { useState } from 'react';
import { Button } from 'atelier-ui/button';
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
      <Button type="button" onClick={() => setShown((current) => !current)}>
        Open / close
      </Button>
      <ImagePreviewGroup onVisibleChange={setShown} visible={shown}>
        <>
          <Image src={swatch} alt="Violet" width={80} />
          <Image src={swatch.replace('685cf6', '27816a')} alt="Mint" width={80} />
        </>
      </ImagePreviewGroup>
    </>
  );
}`},{prop:`onVisibleChange`,Demo:f,code:`import { useState } from 'react';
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
}`},{prop:`children`,Demo:p,code:`import { ImagePreviewGroup } from 'atelier-ui/image';

export default function ChildrenExample() {
  return (
    <ImagePreviewGroup>
      <strong>Aurora Studio</strong>
    </ImagePreviewGroup>
  );
}`}];export{m as default};