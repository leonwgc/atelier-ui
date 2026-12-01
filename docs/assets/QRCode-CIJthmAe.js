import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{N as n}from"./index-SovvIJ42.js";var r=e(),i=t(),a=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%22120%22%20height%3D%2280%22%20fill%3D%22%23685cf6%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2240%22%20r%3D%2224%22%20fill%3D%22%23f0efff%22%2F%3E%3C%2Fsvg%3E`;function o(){return(0,i.jsx)(n,{value:`https://example.com/studio`})}function s(){return(0,i.jsx)(n,{value:`Aurora Studio`,size:208})}function c(){let e=[`canvas`,`svg`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`type`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{value:`Aurora Studio`,type:e[t]})]})}function l(){let e=[`H`,`L`,`M`,`Q`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`errorLevel`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{value:`Aurora Studio`,errorLevel:e[t]})]})}function u(){return(0,i.jsx)(n,{value:`Aurora Studio`,color:`#27816a`})}function d(){return(0,i.jsx)(n,{value:`Aurora Studio`,bgColor:`#f0efff`})}function f(){return(0,i.jsx)(n,{value:`Aurora Studio`,icon:a})}function p(){return(0,i.jsx)(n,{value:`Aurora Studio`,icon:a,iconSize:28})}function m(){let[e,t]=(0,r.useState)(!1);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),` `,`bordered`]}),(0,i.jsx)(n,{value:`Aurora Studio`,bordered:e})]})}function h(){return(0,i.jsx)(n,{value:`Aurora Studio`,margin:4})}function g(){let e=[`expired`,`loading`,`active`,`scanned`],[t,a]=(0,r.useState)(0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[`status`,` `,(0,i.jsx)(`select`,{value:t,onChange:e=>a(Number(e.target.value)),children:e.map((e,t)=>(0,i.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,i.jsx)(n,{value:`Aurora Studio`,status:e[t]})]})}function _(){let[e,t]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{value:`Aurora Studio`,status:`expired`,onRefresh:()=>t(`onRefresh`)}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function v(){return(0,i.jsx)(n,{value:`Aurora Studio`,status:`expired`,statusRender:(e,{onRefresh:t})=>(0,i.jsxs)(`button`,{onClick:t,children:[e,` ↻`]})})}function y(){return(0,i.jsx)(n,{value:`Aurora Studio`,title:`Project settings`})}var b=[{prop:`value`,Demo:o,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function ValueExample() {
  return <QRCode value="https://example.com/studio" />;
}`},{prop:`size`,Demo:s,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function SizeExample() {
  return <QRCode value="Aurora Studio" size={208} />;
}`},{prop:`type`,Demo:c,code:`import { useState } from 'react';
import { QRCode } from 'atelier-ui/qrcode';

export default function TypeExample() {
  const choices = ['canvas', 'svg'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        type{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <QRCode value="Aurora Studio" type={choices[choice]} />
    </>
  );
}`},{prop:`errorLevel`,Demo:l,code:`import { useState } from 'react';
import { QRCode } from 'atelier-ui/qrcode';

export default function ErrorLevelExample() {
  const choices = ['H', 'L', 'M', 'Q'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        errorLevel{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <QRCode value="Aurora Studio" errorLevel={choices[choice]} />
    </>
  );
}`},{prop:`color`,Demo:u,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function ColorExample() {
  return <QRCode value="Aurora Studio" color="#27816a" />;
}`},{prop:`bgColor`,Demo:d,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function BgColorExample() {
  return <QRCode value="Aurora Studio" bgColor="#f0efff" />;
}`},{prop:`icon`,Demo:f,code:`import { QRCode } from 'atelier-ui/qrcode';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function IconExample() {
  return <QRCode value="Aurora Studio" icon={swatch} />;
}`},{prop:`iconSize`,Demo:p,code:`import { QRCode } from 'atelier-ui/qrcode';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function IconSizeExample() {
  return <QRCode value="Aurora Studio" icon={swatch} iconSize={28} />;
}`},{prop:`bordered`,Demo:m,code:`import { useState } from 'react';
import { QRCode } from 'atelier-ui/qrcode';

export default function BorderedExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        bordered
      </label>
      <QRCode value="Aurora Studio" bordered={enabled} />
    </>
  );
}`},{prop:`margin`,Demo:h,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function MarginExample() {
  return <QRCode value="Aurora Studio" margin={4} />;
}`},{prop:`status`,Demo:g,code:`import { useState } from 'react';
import { QRCode } from 'atelier-ui/qrcode';

export default function StatusExample() {
  const choices = ['expired', 'loading', 'active', 'scanned'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        status{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <QRCode value="Aurora Studio" status={choices[choice]} />
    </>
  );
}`},{prop:`onRefresh`,Demo:_,code:`import { useState } from 'react';
import { QRCode } from 'atelier-ui/qrcode';

export default function OnRefreshExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <QRCode value="Aurora Studio" status="expired" onRefresh={() => setResult('onRefresh')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`statusRender`,Demo:v,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function StatusRenderExample() {
  return (
    <QRCode
      value="Aurora Studio"
      status="expired"
      statusRender={(status, { onRefresh }) => <button onClick={onRefresh}>{status} ↻</button>}
    />
  );
}`},{prop:`title`,Demo:y,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function TitleExample() {
  return <QRCode value="Aurora Studio" title="Project settings" />;
}`}];export{b as default};