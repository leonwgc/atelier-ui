import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{n}from"./react-dom-GUx_Ucf9.js";import{i as r}from"./locale-Bdg91B3T.js";import{t as i}from"./Button-QIkGqfpk.js";import{t as a}from"./Pagination-SmlxOE8h.js";import{Rt as o}from"./index-Xcosv4wj.js";var s=e(),c=t();function l(){let e=[`dark`,`light`],[t,r]=(0,s.useState)(0);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(o,{className:`prop-demo__choice`,label:`colorScheme`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,c.jsx)(n,{colorScheme:e[t],children:(0,c.jsx)(i,{variant:`primary`,children:`Aurora`})})]})}function u(){let[e,t]=(0,s.useState)(1);return(0,c.jsx)(n,{children:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(a,{current:e,pageSize:10,total:24,onChange:t}),(0,c.jsx)(i,{variant:`primary`,children:`Studio`})]})})}function d(){let[e,t]=(0,s.useState)(1);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`style`,{children:`.studio-config { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,c.jsx)(n,{prefixCls:`studio`,children:(0,c.jsx)(a,{current:e,pageSize:10,total:24,onChange:t})})]})}function f(){let[e,t]=(0,s.useState)(1),r=[`rtl`,`ltr`],[i,l]=(0,s.useState)(0);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(o,{className:`prop-demo__choice`,label:`direction`,size:`sm`,options:r.map((e,t)=>({label:String(e),value:String(t)})),value:String(i),onChange:e=>l(Number(e))}),(0,c.jsx)(n,{direction:r[i],children:(0,c.jsx)(a,{current:e,pageSize:10,total:24,onChange:t})})]})}function p(){let e=[`small`,`middle`,`large`],[t,r]=(0,s.useState)(0);return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(o,{className:`prop-demo__choice`,label:`size`,size:`sm`,options:e.map((e,t)=>({label:String(e),value:String(t)})),value:String(t),onChange:e=>r(Number(e))}),(0,c.jsx)(n,{size:e[t],children:(0,c.jsx)(i,{children:`Studio`})})]})}function m(){let[e,t]=(0,s.useState)(1);return(0,c.jsx)(n,{locale:`en-US`,children:(0,c.jsx)(a,{current:e,pageSize:10,total:24,onChange:t})})}function h(){let[e,t]=(0,s.useState)(1);return(0,c.jsx)(n,{locale:`studio`,locales:{studio:{...r,locale:`studio`}},children:(0,c.jsx)(a,{current:e,pageSize:10,total:24,onChange:t})})}function g(){let[e,t]=(0,s.useState)(1);return(0,c.jsx)(n,{messages:{"pagination.total":`Records: {total}`},children:(0,c.jsx)(a,{current:e,pageSize:10,total:24,onChange:t})})}function _(){return(0,c.jsx)(n,{theme:{primaryColor:`#27816a`},children:(0,c.jsx)(i,{variant:`primary`,children:`Aurora`})})}var v=[{prop:`colorScheme`,Demo:l,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Button } from 'atelier-ui/button';

export default function ColorSchemeExample() {
  const choices = ['dark', 'light'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="colorScheme"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <ConfigProvider colorScheme={choices[choice]}>
        <Button variant="primary">Aurora</Button>
      </ConfigProvider>
    </>
  );
}`},{prop:`children`,Demo:u,code:`import { useState } from 'react';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Pagination } from 'atelier-ui/pagination';
import { Button } from 'atelier-ui/button';

export default function ChildrenExample() {
  const [page, setPage] = useState(1);
  return (
    <ConfigProvider>
      <>
        <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
        <Button variant="primary">Studio</Button>
      </>
    </ConfigProvider>
  );
}`},{prop:`prefixCls`,Demo:d,code:`import { useState } from 'react';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Pagination } from 'atelier-ui/pagination';

export default function PrefixClsExample() {
  const [page, setPage] = useState(1);
  return (
    <>
      <style>{'.studio-config { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <ConfigProvider prefixCls="studio">
        <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
      </ConfigProvider>
    </>
  );
}`},{prop:`direction`,Demo:f,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Pagination } from 'atelier-ui/pagination';

export default function DirectionExample() {
  const [page, setPage] = useState(1);
  const choices = ['rtl', 'ltr'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="direction"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <ConfigProvider direction={choices[choice]}>
        <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
      </ConfigProvider>
    </>
  );
}`},{prop:`size`,Demo:p,code:`import { useState } from 'react';
import { Select } from 'atelier-ui/select';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Button } from 'atelier-ui/button';

export default function SizeExample() {
  const choices = ['small', 'middle', 'large'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="size"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <ConfigProvider size={choices[choice]}>
        <Button>Studio</Button>
      </ConfigProvider>
    </>
  );
}`},{prop:`locale`,Demo:m,code:`import { useState } from 'react';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Pagination } from 'atelier-ui/pagination';

export default function LocaleExample() {
  const [page, setPage] = useState(1);
  return (
    <ConfigProvider locale="en-US">
      <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
    </ConfigProvider>
  );
}`},{prop:`locales`,Demo:h,code:`import { useState } from 'react';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Pagination } from 'atelier-ui/pagination';
import { enUS } from 'atelier-ui/locale';

export default function LocalesExample() {
  const [page, setPage] = useState(1);
  return (
    <ConfigProvider locale="studio" locales={{ studio: { ...enUS, locale: 'studio' } }}>
      <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
    </ConfigProvider>
  );
}`},{prop:`messages`,Demo:g,code:`import { useState } from 'react';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Pagination } from 'atelier-ui/pagination';

export default function MessagesExample() {
  const [page, setPage] = useState(1);
  return (
    <ConfigProvider messages={{ 'pagination.total': 'Records: {total}' }}>
      <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
    </ConfigProvider>
  );
}`},{prop:`theme`,Demo:_,code:`import { ConfigProvider } from 'atelier-ui/config-provider';
import { Button } from 'atelier-ui/button';

export default function ThemeExample() {
  return (
    <ConfigProvider theme={{ primaryColor: '#27816a' }}>
      <Button variant="primary">Aurora</Button>
    </ConfigProvider>
  );
}`}];export{v as default};