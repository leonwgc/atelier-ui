import{t as e}from"./jsx-runtime-DdBOsK9k.js";import{r as t}from"./index-Xcosv4wj.js";var n=e(),r=Array.from({length:32},(e,t)=>({id:t+1,name:`Studio ${t+1}`}));function i(){return(0,n.jsx)(t,{items:r.slice(0,4),renderItem:e=>e.name,staggerDelay:250})}function a(){return(0,n.jsx)(t,{items:r.slice(0,4),renderItem:e=>e.name,duration:900})}function o(){return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,n.jsx)(t,{items:r.slice(0,4),renderItem:e=>e.name,itemClassName:`studio-accent`})]})}function s(){return(0,n.jsx)(t,{items:r.slice(0,6),renderItem:e=>e.name})}function c(){return(0,n.jsx)(t,{items:r.slice(0,4),renderItem:(e,t)=>(0,n.jsxs)(`strong`,{children:[t+1,`. `,e.name]})})}function l(){return(0,n.jsx)(t,{items:r.slice(0,4),renderItem:e=>e.name,getItemKey:e=>e.id})}var u=[{prop:`staggerDelay`,Demo:i,code:`import { AnimatedList } from 'atelier-ui/animated-list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function StaggerDelayExample() {
  return (
    <AnimatedList items={projects.slice(0, 4)} renderItem={(project) => project.name} staggerDelay={250} />
  );
}`},{prop:`duration`,Demo:a,code:`import { AnimatedList } from 'atelier-ui/animated-list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function DurationExample() {
  return <AnimatedList items={projects.slice(0, 4)} renderItem={(project) => project.name} duration={900} />;
}`},{prop:`itemClassName`,Demo:o,code:`import { AnimatedList } from 'atelier-ui/animated-list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ItemClassNameExample() {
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
}`},{prop:`items`,Demo:s,code:`import { AnimatedList } from 'atelier-ui/animated-list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function ItemsExample() {
  return <AnimatedList items={projects.slice(0, 6)} renderItem={(project) => project.name} />;
}`},{prop:`renderItem`,Demo:c,code:`import { AnimatedList } from 'atelier-ui/animated-list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function RenderItemExample() {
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
}`},{prop:`getItemKey`,Demo:l,code:`import { AnimatedList } from 'atelier-ui/animated-list';

const projects = Array.from({ length: 32 }, (_, index) => ({ id: index + 1, name: \`Studio \${index + 1}\` }));

export default function GetItemKeyExample() {
  return (
    <AnimatedList
      items={projects.slice(0, 4)}
      renderItem={(project) => project.name}
      getItemKey={(project) => project.id}
    />
  );
}`}];export{u as default};