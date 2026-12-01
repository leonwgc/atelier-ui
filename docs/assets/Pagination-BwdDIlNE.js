import{n as e,t}from"./jsx-runtime-DdBOsK9k.js";import{t as n}from"./Checkbox-DoQbb7DP.js";import{t as r}from"./Pagination-SmlxOE8h.js";var i=e(),a=t();function o(){let[e,t]=(0,i.useState)(3),[n,o]=(0,i.useState)(10);return(0,a.jsx)(r,{current:e,total:80,pageSize:n,onChange:(e,n)=>{t(e),o(n)}})}function s(){let[e,t]=(0,i.useState)(1),[n,o]=(0,i.useState)(5);return(0,a.jsx)(r,{current:e,total:80,pageSize:n,onChange:(e,n)=>{t(e),o(n)}})}function c(){let[e,t]=(0,i.useState)(1),[n,o]=(0,i.useState)(10);return(0,a.jsx)(r,{current:e,total:120,pageSize:n,onChange:(e,n)=>{t(e),o(n)}})}function l(){let[e,t]=(0,i.useState)(1),[n,o]=(0,i.useState)(10),[s,c]=(0,i.useState)(``);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(r,{current:e,total:80,pageSize:n,onChange:(e,n)=>{t(e),o(n),c(String(e))}}),(0,a.jsx)(`output`,{"aria-live":`polite`,children:s||`—`})]})}function u(){let[e,t]=(0,i.useState)(1),[n,o]=(0,i.useState)(10);return(0,a.jsx)(r,{current:e,total:80,pageSize:n,onChange:(e,n)=>{t(e),o(n)},showSizeChanger:!0,pageSizeOptions:[2,5,10]})}function d(){let[e,t]=(0,i.useState)(1),[o,s]=(0,i.useState)(10),[c,l]=(0,i.useState)(!0);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(n,{checked:c,onChange:e=>l(e.target.checked),children:`showSizeChanger`}),(0,a.jsx)(r,{current:e,total:80,pageSize:o,onChange:(e,n)=>{t(e),s(n)},showSizeChanger:c})]})}var f=[{prop:`current`,Demo:o,code:`import { useState } from 'react';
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
}`},{prop:`pageSize`,Demo:s,code:`import { useState } from 'react';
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
}`},{prop:`total`,Demo:c,code:`import { useState } from 'react';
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
}`},{prop:`onChange`,Demo:l,code:`import { useState } from 'react';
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
}`},{prop:`pageSizeOptions`,Demo:u,code:`import { useState } from 'react';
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
}`},{prop:`showSizeChanger`,Demo:d,code:`import { useState } from 'react';
import { Checkbox } from 'atelier-ui/checkbox';
import { Pagination } from 'atelier-ui/pagination';

export default function ShowSizeChangerExample() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        showSizeChanger
      </Checkbox>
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
}`}];export{f as default};