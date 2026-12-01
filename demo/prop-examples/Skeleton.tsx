import { useState } from 'react';
import { Skeleton } from '../../src/entries/skeleton';

export function ActiveExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        active
      </label>
      <Skeleton active={enabled} />
    </>
  );
}

export function AvatarExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        avatar
      </label>
      <Skeleton avatar={enabled} />
    </>
  );
}

export function TitleExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        title
      </label>
      <Skeleton title={enabled} />
    </>
  );
}

export function ParagraphExample() {
  return <Skeleton paragraph={{ rows: 4 }} />;
}
