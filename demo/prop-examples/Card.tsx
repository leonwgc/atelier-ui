import { Icon } from '../../src/entries/icon';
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

export function LoadingExample() {
  const [enabled, setEnabled] = useState(true);
  return <>
    <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>Loading project</Checkbox>
    <Card title="Project" loading={enabled}>Aurora Studio</Card>
  </>;
}

export function CoverExample() {
  return <Card cover={<div style={{ background: 'var(--at-color-primary-soft)', padding: 24 }}><Icon name="folder" size={32} /></div>}>Aurora Studio</Card>;
}

export function ActionsExample() {
  const [saved, setSaved] = useState(false);
  return <Card title="Aurora Studio" actions={<Button size="sm" onClick={() => setSaved(!saved)}>{saved ? 'Unsave' : 'Save'}</Button>}>
    {saved ? 'Saved projects' : 'Recent projects'}
  </Card>;
}
