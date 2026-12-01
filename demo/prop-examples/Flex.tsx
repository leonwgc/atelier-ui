import { useState } from 'react';
import { Checkbox } from '../../src/entries/checkbox';
import { Flex } from '../../src/entries/flex';

export function VerticalExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        vertical
      </Checkbox>
      <Flex vertical={enabled}>
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Flex>
    </>
  );
}

export function GapExample() {
  return (
    <Flex gap={24}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Flex>
  );
}

export function AlignExample() {
  return (
    <Flex style={{ minHeight: 80 }} align="flex-end">
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Flex>
  );
}

export function JustifyExample() {
  return (
    <Flex justify="space-between">
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Flex>
  );
}

export function WrapExample() {
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        wrap
      </Checkbox>
      <div style={{ maxWidth: 100 }}>
        <Flex wrap={enabled}>
          <span>Aurora</span>
          <span>Orion</span>
          <span>Vega</span>
        </Flex>
      </div>
    </>
  );
}

export function ChildrenExample() {
  return (
    <Flex>
      <strong>Aurora Studio</strong>
    </Flex>
  );
}
