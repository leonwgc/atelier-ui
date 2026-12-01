import { Empty } from '../../src/entries/empty';

export function DescriptionExample() {
  return <Empty description="Aurora Studio" />;
}

export function ImageExample() {
  return <Empty description="No projects" image={<span>◇</span>} />;
}

export function ChildrenExample() {
  return (
    <Empty description="No projects">
      <strong>Aurora Studio</strong>
    </Empty>
  );
}
