import{t as e}from"./jsx-runtime-DdBOsK9k.js";import{nt as t,tt as n}from"./index-Xcosv4wj.js";var r=e();function i(){return(0,r.jsxs)(n,{columns:4,children:[(0,r.jsx)(t,{span:{xs:1,sm:2,lg:3},children:`Aurora`}),(0,r.jsx)(t,{span:1,children:`Orion`})]})}function a(){return(0,r.jsxs)(n,{columns:4,children:[(0,r.jsx)(t,{children:(0,r.jsx)(`strong`,{children:`Aurora Studio`})}),(0,r.jsx)(t,{children:`Orion`})]})}function o(){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,r.jsxs)(n,{columns:4,children:[(0,r.jsx)(t,{className:`studio-accent`,children:`Aurora`}),(0,r.jsx)(t,{children:`Orion`})]})]})}var s=[{prop:`span`,Demo:i,code:`import { GridCol, Grid } from 'atelier-ui/grid';

export default function SpanExample() {
  return (
    <Grid columns={4}>
      <GridCol span={{ xs: 1, sm: 2, lg: 3 }}>Aurora</GridCol>
      <GridCol span={1}>Orion</GridCol>
    </Grid>
  );
}`},{prop:`children`,Demo:a,code:`import { GridCol, Grid } from 'atelier-ui/grid';

export default function ChildrenExample() {
  return (
    <Grid columns={4}>
      <GridCol>
        <strong>Aurora Studio</strong>
      </GridCol>
      <GridCol>Orion</GridCol>
    </Grid>
  );
}`},{prop:`className`,Demo:o,code:`import { GridCol, Grid } from 'atelier-ui/grid';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Grid columns={4}>
        <GridCol className="studio-accent">Aurora</GridCol>
        <GridCol>Orion</GridCol>
      </Grid>
    </>
  );
}`}];export{s as default};