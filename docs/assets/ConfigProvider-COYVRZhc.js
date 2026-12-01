import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{t as n}from"./ConfigProvider-DeKha6EB.js";import{i as r}from"./locale-9hEy4Te3.js";import{Ht as i,cn as a}from"./index-SovvIJ42.js";var o=e(),s=t();function c(){let e=[`dark`,`light`],[t,r]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(`label`,{children:[`colorScheme`,` `,(0,s.jsx)(`select`,{value:t,onChange:e=>r(Number(e.target.value)),children:e.map((e,t)=>(0,s.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,s.jsx)(n,{colorScheme:e[t],children:(0,s.jsx)(a,{variant:`primary`,children:`Aurora`})})]})}function l(){let[e,t]=(0,o.useState)(1);return(0,s.jsx)(n,{children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(i,{current:e,pageSize:10,total:24,onChange:t}),(0,s.jsx)(a,{variant:`primary`,children:`Studio`})]})})}function u(){let[e,t]=(0,o.useState)(1);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(`style`,{children:`.studio-config { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,s.jsx)(n,{prefixCls:`studio`,children:(0,s.jsx)(i,{current:e,pageSize:10,total:24,onChange:t})})]})}function d(){let[e,t]=(0,o.useState)(1),r=[`rtl`,`ltr`],[a,c]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(`label`,{children:[`direction`,` `,(0,s.jsx)(`select`,{value:a,onChange:e=>c(Number(e.target.value)),children:r.map((e,t)=>(0,s.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,s.jsx)(n,{direction:r[a],children:(0,s.jsx)(i,{current:e,pageSize:10,total:24,onChange:t})})]})}function f(){let e=[`small`,`middle`,`large`],[t,r]=(0,o.useState)(0);return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(`label`,{children:[`size`,` `,(0,s.jsx)(`select`,{value:t,onChange:e=>r(Number(e.target.value)),children:e.map((e,t)=>(0,s.jsx)(`option`,{value:t,children:String(e)},String(e)))})]}),(0,s.jsx)(n,{size:e[t],children:(0,s.jsx)(a,{children:`Studio`})})]})}function p(){let[e,t]=(0,o.useState)(1);return(0,s.jsx)(n,{locale:`en-US`,children:(0,s.jsx)(i,{current:e,pageSize:10,total:24,onChange:t})})}function m(){let[e,t]=(0,o.useState)(1);return(0,s.jsx)(n,{locale:`studio`,locales:{studio:{...r,locale:`studio`}},children:(0,s.jsx)(i,{current:e,pageSize:10,total:24,onChange:t})})}function h(){let[e,t]=(0,o.useState)(1);return(0,s.jsx)(n,{messages:{"pagination.total":`Records: {total}`},children:(0,s.jsx)(i,{current:e,pageSize:10,total:24,onChange:t})})}function g(){return(0,s.jsx)(n,{theme:{primaryColor:`#27816a`},children:(0,s.jsx)(a,{variant:`primary`,children:`Aurora`})})}var _=[{prop:`colorScheme`,Demo:c,code:`import { useState } from 'react';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Button } from 'atelier-ui/button';

export default function ColorSchemeExample() {
  const choices = ['dark', 'light'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        colorScheme{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <ConfigProvider colorScheme={choices[choice]}>
        <Button variant="primary">Aurora</Button>
      </ConfigProvider>
    </>
  );
}`},{prop:`children`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`prefixCls`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`direction`,Demo:d,code:`import { useState } from 'react';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Pagination } from 'atelier-ui/pagination';

export default function DirectionExample() {
  const [page, setPage] = useState(1);
  const choices = ['rtl', 'ltr'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        direction{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <ConfigProvider direction={choices[choice]}>
        <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
      </ConfigProvider>
    </>
  );
}`},{prop:`size`,Demo:f,code:`import { useState } from 'react';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Button } from 'atelier-ui/button';

export default function SizeExample() {
  const choices = ['small', 'middle', 'large'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <ConfigProvider size={choices[choice]}>
        <Button>Studio</Button>
      </ConfigProvider>
    </>
  );
}`},{prop:`locale`,Demo:p,code:`import { useState } from 'react';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Pagination } from 'atelier-ui/pagination';

export default function LocaleExample() {
  const [page, setPage] = useState(1);
  return (
    <ConfigProvider locale="en-US">
      <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
    </ConfigProvider>
  );
}`},{prop:`locales`,Demo:m,code:`import { useState } from 'react';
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
}`},{prop:`messages`,Demo:h,code:`import { useState } from 'react';
import { ConfigProvider } from 'atelier-ui/config-provider';
import { Pagination } from 'atelier-ui/pagination';

export default function MessagesExample() {
  const [page, setPage] = useState(1);
  return (
    <ConfigProvider messages={{ 'pagination.total': 'Records: {total}' }}>
      <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
    </ConfigProvider>
  );
}`},{prop:`theme`,Demo:g,code:`import { ConfigProvider } from 'atelier-ui/config-provider';
import { Button } from 'atelier-ui/button';

export default function ThemeExample() {
  return (
    <ConfigProvider theme={{ primaryColor: '#27816a' }}>
      <Button variant="primary">Aurora</Button>
    </ConfigProvider>
  );
}`}];export{_ as default};