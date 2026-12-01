import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Button-QIkGqfpk.js";import{t as r}from"./Select-K7f_PJyY.js";import{t as i}from"./Checkbox-DoQbb7DP.js";import{j as a}from"./index-Ccf7y596.js";var o=e(),s=t(),c=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22120%22%20height%3D%2280%22%3E%3Crect%20width%3D%22120%22%20height%3D%2280%22%20fill%3D%22%23685cf6%22%2F%3E%3Ccircle%20cx%3D%2260%22%20cy%3D%2240%22%20r%3D%2224%22%20fill%3D%22%23f0efff%22%2F%3E%3C%2Fsvg%3E`;function l(){return(0,s.jsx)(a,{value:`https://example.com/studio`})}function u(){return(0,s.jsx)(a,{value:`Aurora Studio`,size:208})}function d(){let e=[`canvas`,`svg`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`type`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{value:`Aurora Studio`,type:e[t]})]})}function f(){let e=[`H`,`L`,`M`,`Q`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`errorLevel`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{value:`Aurora Studio`,errorLevel:e[t]})]})}function p(){return(0,s.jsx)(a,{value:`Aurora Studio`,color:`#27816a`})}function m(){return(0,s.jsx)(a,{value:`Aurora Studio`,bgColor:`#f0efff`})}function h(){return(0,s.jsx)(a,{value:`Aurora Studio`,icon:c})}function g(){return(0,s.jsx)(a,{value:`Aurora Studio`,icon:c,iconSize:28})}function _(){let[e,t]=(0,o.useState)(!1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{checked:e,onChange:e=>t(e.target.checked),children:`bordered`}),(0,s.jsx)(a,{value:`Aurora Studio`,bordered:e})]})}function v(){return(0,s.jsx)(a,{value:`Aurora Studio`,margin:4})}function y(){let e=[`expired`,`loading`,`active`,`scanned`],[t,n]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(r,{className:`prop-demo__choice`,label:`status`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>n(Number(e))}),(0,s.jsx)(a,{value:`Aurora Studio`,status:e[t]})]})}function b(){let[e,t]=(0,o.useState)(``);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a,{value:`Aurora Studio`,status:`expired`,onRefresh:()=>t(`onRefresh`)}),(0,s.jsx)(`output`,{"aria-live":`polite`,children:e||`—`})]})}function x(){return(0,s.jsx)(a,{value:`Aurora Studio`,status:`expired`,statusRender:(e,{onRefresh:t})=>(0,s.jsxs)(n,{onClick:t,children:[e,` ↻`]})})}function S(){return(0,s.jsx)(a,{value:`Aurora Studio`,title:`Project settings`})}var C=[{prop:`value`,Demo:l,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function ValueExample() {
  return <QRCode value="https://example.com/studio" />;
}`},{prop:`size`,Demo:u,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function SizeExample() {
  return <QRCode value="Aurora Studio" size={208} />;
}`},{prop:`type`,Demo:d,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { QRCode } from 'atelier-ui/qrcode';

export default function TypeExample() {
  const choices = ['canvas', 'svg'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="type"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <QRCode value="Aurora Studio" type={choices[choice]} />
    </>
  );
}`},{prop:`errorLevel`,Demo:f,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { QRCode } from 'atelier-ui/qrcode';

export default function ErrorLevelExample() {
  const choices = ['H', 'L', 'M', 'Q'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="errorLevel"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <QRCode value="Aurora Studio" errorLevel={choices[choice]} />
    </>
  );
}`},{prop:`color`,Demo:p,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function ColorExample() {
  return <QRCode value="Aurora Studio" color="#27816a" />;
}`},{prop:`bgColor`,Demo:m,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function BgColorExample() {
  return <QRCode value="Aurora Studio" bgColor="#f0efff" />;
}`},{prop:`icon`,Demo:h,code:`import { QRCode } from 'atelier-ui/qrcode';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function IconExample() {
  return <QRCode value="Aurora Studio" icon={swatch} />;
}`},{prop:`iconSize`,Demo:g,code:`import { QRCode } from 'atelier-ui/qrcode';

const swatch =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80"><rect width="120" height="80" fill="#685cf6"/><circle cx="60" cy="40" r="24" fill="#f0efff"/></svg>',
  );

export default function IconSizeExample() {
  return <QRCode value="Aurora Studio" icon={swatch} iconSize={28} />;
}`},{prop:`bordered`,Demo:_,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { QRCode } from 'atelier-ui/qrcode';

export default function BorderedExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        bordered
      </Checkbox>
      <QRCode value="Aurora Studio" bordered={enabled} />
    </>
  );
}`},{prop:`margin`,Demo:v,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function MarginExample() {
  return <QRCode value="Aurora Studio" margin={4} />;
}`},{prop:`status`,Demo:y,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { QRCode } from 'atelier-ui/qrcode';

export default function StatusExample() {
  const choices = ['expired', 'loading', 'active', 'scanned'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <QRCode value="Aurora Studio" status={choices[choice]} />
    </>
  );
}`},{prop:`onRefresh`,Demo:b,code:`import { useState } from 'react';
import { QRCode } from 'atelier-ui/qrcode';

export default function OnRefreshExample() {
  const [result, setResult] = useState('');
  return (
    <>
      <QRCode value="Aurora Studio" status="expired" onRefresh={() => setResult('onRefresh')} />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`statusRender`,Demo:x,code:`import { Button } from 'atelier-ui/button';
import { QRCode } from 'atelier-ui/qrcode';

export default function StatusRenderExample() {
  return (
    <QRCode
      value="Aurora Studio"
      status="expired"
      statusRender={(status, { onRefresh }) => <Button onClick={onRefresh}>{status} ↻</Button>}
    />
  );
}`},{prop:`title`,Demo:S,code:`import { QRCode } from 'atelier-ui/qrcode';

export default function TitleExample() {
  return <QRCode value="Aurora Studio" title="Project settings" />;
}`}];export{C as default};