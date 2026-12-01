import{t as e}from"./jsx-runtime-By92Zj0g.js";import{Gt as t}from"./index-SovvIJ42.js";var n=e(),r=[{title:`Studio`},{title:`Projects`},{title:`Aurora`}];function i(){return(0,n.jsx)(t,{items:r.slice(0,2).reverse()})}function a(){return(0,n.jsx)(t,{items:r,separator:`→`})}var o=[{prop:`items`,Demo:i,code:`import { Breadcrumb } from 'atelier-ui/breadcrumb';

const items = [{ title: 'Studio' }, { title: 'Projects' }, { title: 'Aurora' }];

export default function ItemsExample() {
  return <Breadcrumb items={items.slice(0, 2).reverse()} />;
}`},{prop:`separator`,Demo:a,code:`import { Breadcrumb } from 'atelier-ui/breadcrumb';

const items = [{ title: 'Studio' }, { title: 'Projects' }, { title: 'Aurora' }];

export default function SeparatorExample() {
  return <Breadcrumb items={items} separator="→" />;
}`}];export{o as default};