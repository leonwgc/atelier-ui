import { AnimatedList } from '../../src/entries/animated-list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: `Studio ${index + 1}` }));

export function StaggerDelayExample() {
  return (
    <AnimatedList items={projects.slice(0, 4)} renderItem={(project) => project.name} staggerDelay={250} />
  );
}

export function DurationExample() {
  return <AnimatedList items={projects.slice(0, 4)} renderItem={(project) => project.name} duration={900} />;
}

export function ItemClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <AnimatedList
        items={projects.slice(0, 4)}
        renderItem={(project) => project.name}
        itemClassName="studio-accent"
      />
    </>
  );
}

export function ItemsExample() {
  return <AnimatedList items={projects.slice(0, 6)} renderItem={(project) => project.name} />;
}

export function RenderItemExample() {
  return (
    <AnimatedList
      items={projects.slice(0, 4)}
      renderItem={(project, index) => (
        <strong>
          {index + 1}. {project.name}
        </strong>
      )}
    />
  );
}

export function GetItemKeyExample() {
  return (
    <AnimatedList
      items={projects.slice(0, 4)}
      renderItem={(project) => project.name}
      getItemKey={(project) => project.id}
    />
  );
}
