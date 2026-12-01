import{n as e,t}from"./jsx-runtime-By92Zj0g.js";import{Ht as n}from"./index-SovvIJ42.js";var r=e(),i=t();function a(){let[e,t]=(0,r.useState)(3),[a,o]=(0,r.useState)(10);return(0,i.jsx)(n,{current:e,total:80,pageSize:a,onChange:(e,n)=>{t(e),o(n)}})}function o(){let[e,t]=(0,r.useState)(1),[a,o]=(0,r.useState)(5);return(0,i.jsx)(n,{current:e,total:80,pageSize:a,onChange:(e,n)=>{t(e),o(n)}})}function s(){let[e,t]=(0,r.useState)(1),[a,o]=(0,r.useState)(10);return(0,i.jsx)(n,{current:e,total:120,pageSize:a,onChange:(e,n)=>{t(e),o(n)}})}function c(){let[e,t]=(0,r.useState)(1),[a,o]=(0,r.useState)(10),[s,c]=(0,r.useState)(``);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(n,{current:e,total:80,pageSize:a,onChange:(e,n)=>{t(e),o(n),c(String(e))}}),(0,i.jsx)(`output`,{"aria-live":`polite`,children:s||`—`})]})}function l(){let[e,t]=(0,r.useState)(1),[a,o]=(0,r.useState)(10);return(0,i.jsx)(n,{current:e,total:80,pageSize:a,onChange:(e,n)=>{t(e),o(n)},showSizeChanger:!0,pageSizeOptions:[2,5,10]})}function u(){let[e,t]=(0,r.useState)(1),[a,o]=(0,r.useState)(10),[s,c]=(0,r.useState)(!0);return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(`label`,{children:[(0,i.jsx)(`input`,{type:`checkbox`,checked:s,onChange:e=>c(e.target.checked)}),` `,`showSizeChanger`]}),(0,i.jsx)(n,{current:e,total:80,pageSize:a,onChange:(e,n)=>{t(e),o(n)},showSizeChanger:s})]})}var d=[{prop:`current`,Demo:a,code:`import { useState } from 'react';
import { Pagination } from 'atelier-ui/pagination';

export default function CurrentExample() {
  const [page, setPage] = useState(3);
  const [size, setSize] = useState(10);
  return (
    <Pagination
      current={page}
      total={80}
      pageSize={size}
      onChange={(next, nextSize) => {
        setPage(next);
        setSize(nextSize);
      }}
    />
  );
}`},{prop:`pageSize`,Demo:o,code:`import { useState } from 'react';
import { Pagination } from 'atelier-ui/pagination';

export default function PageSizeExample() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(5);
  return (
    <Pagination
      current={page}
      total={80}
      pageSize={size}
      onChange={(next, nextSize) => {
        setPage(next);
        setSize(nextSize);
      }}
    />
  );
}`},{prop:`total`,Demo:s,code:`import { useState } from 'react';
import { Pagination } from 'atelier-ui/pagination';

export default function TotalExample() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  return (
    <Pagination
      current={page}
      total={120}
      pageSize={size}
      onChange={(next, nextSize) => {
        setPage(next);
        setSize(nextSize);
      }}
    />
  );
}`},{prop:`onChange`,Demo:c,code:`import { useState } from 'react';
import { Pagination } from 'atelier-ui/pagination';

export default function OnChangeExample() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [result, setResult] = useState('');
  return (
    <>
      <Pagination
        current={page}
        total={80}
        pageSize={size}
        onChange={(next, nextSize) => {
          setPage(next);
          setSize(nextSize);
          setResult(String(next));
        }}
      />
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}`},{prop:`pageSizeOptions`,Demo:l,code:`import { useState } from 'react';
import { Pagination } from 'atelier-ui/pagination';

export default function PageSizeOptionsExample() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  return (
    <Pagination
      current={page}
      total={80}
      pageSize={size}
      onChange={(next, nextSize) => {
        setPage(next);
        setSize(nextSize);
      }}
      showSizeChanger
      pageSizeOptions={[2, 5, 10]}
    />
  );
}`},{prop:`showSizeChanger`,Demo:u,code:`import { useState } from 'react';
import { Pagination } from 'atelier-ui/pagination';

export default function ShowSizeChangerExample() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        showSizeChanger
      </label>
      <Pagination
        current={page}
        total={80}
        pageSize={size}
        onChange={(next, nextSize) => {
          setPage(next);
          setSize(nextSize);
        }}
        showSizeChanger={enabled}
      />
    </>
  );
}`}];export{d as default};