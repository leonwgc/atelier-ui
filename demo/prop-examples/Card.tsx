import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Checkbox } from '../../src/entries/checkbox';
import { Card } from '../../src/entries/card';

export function TitleExample() {
  return <Card title="Project settings">Aurora Studio</Card>;
}

export function ExtraExample() {
  return <Card extra={<Button type="button">Details</Button>}>Aurora Studio</Card>;
}

export function HoverableExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        hoverable
      </Checkbox>
      <Card hoverable={enabled}>Aurora Studio</Card>
    </>
  );
}

export function BorderedExample() {
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        bordered
      </Checkbox>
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
