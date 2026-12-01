import { Stagger } from '../../src/entries/stagger';

export function ChildrenExample() {
  return (
    <Stagger>
      <strong>Aurora</strong>
      <span>Orion</span>
      <span>Vega</span>
    </Stagger>
  );
}

export function StaggerDelayExample() {
  return (
    <Stagger staggerDelay={250}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Stagger>
  );
}

export function DurationExample() {
  return (
    <Stagger duration={900}>
      <span>Aurora</span>
      <span>Orion</span>
      <span>Vega</span>
    </Stagger>
  );
}

export function ItemClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Stagger itemClassName="studio-accent">
        <span>Aurora</span>
        <span>Orion</span>
        <span>Vega</span>
      </Stagger>
    </>
  );
}
