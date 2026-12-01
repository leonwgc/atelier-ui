import { useState } from 'react';
import { Card } from '../../src/entries/card';

export function TitleExample() {
  return <Card title="Project settings">Aurora Studio</Card>;
}

export function ExtraExample() {
  return <Card extra={<button type="button">Details</button>}>Aurora Studio</Card>;
}

export function HoverableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        hoverable
      </label>
      <Card hoverable={enabled}>Aurora Studio</Card>
    </>
  );
}

export function BorderedExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        bordered
      </label>
      <Card bordered={enabled}>Aurora Studio</Card>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Card>
      <strong>Aurora Studio</strong>
    </Card>
  );
}
