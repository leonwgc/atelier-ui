import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';
import { Pagination } from '../../src/entries/pagination';

export function CurrentExample() {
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
}

export function PageSizeExample() {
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
}

export function TotalExample() {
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
}

export function OnChangeExample() {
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
}

export function PageSizeOptionsExample() {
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
}

export function ShowSizeChangerExample() {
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
}
