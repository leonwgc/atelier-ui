import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';
import { Skeleton } from '../../src/entries/skeleton';

export function ActiveExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        active
      </Checkbox>
      <Skeleton active={enabled} />
    </>
  );
}

export function AvatarExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        avatar
      </Checkbox>
      <Skeleton avatar={enabled} />
    </>
  );
}

export function TitleExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        title
      </Checkbox>
      <Skeleton title={enabled} />
    </>
  );
}

export function ParagraphExample() {
  return <Skeleton paragraph={{ rows: 4 }} />;
}

export function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return <>
    <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>Loading activity</Checkbox>
    <Skeleton loading={enabled} active>Project activity is up to date.</Skeleton>
  </>;
}
