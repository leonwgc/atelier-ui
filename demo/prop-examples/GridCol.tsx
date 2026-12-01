import { GridCol, Grid } from '../../src/entries/grid';

export function SpanExample() {
  return (
    <Grid columns={4}>
      <GridCol span={{ xs: 1, sm: 2, lg: 3 }}>Aurora</GridCol>
      <GridCol span={1}>Orion</GridCol>
    </Grid>
  );
}

export function ChildrenExample() {
  return (
    <Grid columns={4}>
      <GridCol>
        <strong>Aurora Studio</strong>
      </GridCol>
      <GridCol>Orion</GridCol>
    </Grid>
  );
}

export function ClassNameExample() {
  return (
    <>
      <style>{'.studio-accent { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <Grid columns={4}>
        <GridCol className="studio-accent">Aurora</GridCol>
        <GridCol>Orion</GridCol>
      </Grid>
    </>
  );
}
