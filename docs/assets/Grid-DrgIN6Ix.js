import{t as e}from"./jsx-runtime-DdBOsK9k.js";import{nt as t,tt as n}from"./index-Xcosv4wj.js";var r=e();function i(){return(0,r.jsx)(n,{columns:{xs:1,sm:2,md:4},children:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t,{span:{xs:1,md:2},children:`Aurora`}),(0,r.jsx)(t,{span:1,children:`Orion`})]})})}function a(){return(0,r.jsx)(n,{columns:3,gap:24,children:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t,{span:2,children:`Aurora`}),(0,r.jsx)(t,{children:`Orion`})]})})}function o(){return(0,r.jsx)(n,{columns:3,children:(0,r.jsx)(`strong`,{children:`Aurora Studio`})})}function s(){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(`style`,{children:`.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }`}),(0,r.jsx)(n,{columns:3,className:`studio-accent`,children:(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t,{span:2,children:`Aurora`}),(0,r.jsx)(t,{children:`Orion`})]})})]})}var c=[{prop:`columns`,Demo:i,code:`import { Grid, GridCol } from 'atelier-ui/grid';

export default function ColumnsExample() {
  return (
    <Grid columns={{ xs: 1, sm: 2, md: 4 }}>
      <>
        <GridCol span={{ xs: 1, md: 2 }}>Aurora</GridCol>
        <GridCol span={1}>Orion</GridCol>
      </>
    </Grid>
  );
}`},{prop:`gap`,Demo:a,code:`import { Grid, GridCol } from 'atelier-ui/grid';

export default function GapExample() {
  return (
    <Grid columns={3} gap={24}>
      <>
        <GridCol span={2}>Aurora</GridCol>
        <GridCol>Orion</GridCol>
      </>
    </Grid>
  );
}`},{prop:`children`,Demo:o,code:`import { Grid } from 'atelier-ui/grid';

export default function ChildrenExample() {
  return (
    <Grid columns={3}>
      <strong>Aurora Studio</strong>
    </Grid>
  );
}`},{prop:`className`,Demo:s,code:`import { Grid, GridCol } from 'atelier-ui/grid';

export default function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Grid columns={3} className="studio-accent">
        <>
          <GridCol span={2}>Aurora</GridCol>
          <GridCol>Orion</GridCol>
        </>
      </Grid>
    </>
  );
}`}];export{c as default};