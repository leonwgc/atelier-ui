import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Result } from '../../src/entries/result';

export function StatusExample() {
  const choices = ['success', 'error', 'warning', 'info', '404', '500'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <Select
        className="prop-demo__choice"
        label="status"
        size="sm"
        options={choices.map((item, index) => ({ label: String(item), value: String(index) }))}
        value={String(choice)}
        onChange={value => setChoice(Number(value))}
      />
      <Result title="Published" status={choices[choice]} />
    </>
  );
}

export function TitleExample() {
  return <Result title="Project settings" />;
}

export function SubTitleExample() {
  return <Result title="Published" subTitle="Your changes are live" />;
}

export function ExtraExample() {
  return <Result title="Published" extra={<Button type="button">Details</Button>} />;
}
