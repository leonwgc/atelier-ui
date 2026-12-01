import { Grid, GridCol } from '../../src/entries/grid';

export function ColumnsExample() {
  return (
    <Grid columns={{ xs: 1, sm: 2, md: 4 }}>
      <>
        <GridCol span={{ xs: 1, md: 2 }}>Aurora</GridCol>
        <GridCol span={1}>Orion</GridCol>
      </>
    </Grid>
  );
}

export function GapExample() {
  return (
    <Grid columns={3} gap={24}>
      <>
        <GridCol span={2}>Aurora</GridCol>
        <GridCol>Orion</GridCol>
      </>
    </Grid>
  );
}

export function ChildrenExample() {
  return (
    <Grid columns={3}>
      <strong>Aurora Studio</strong>
    </Grid>
  );
}

export function ClassNameExample() {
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
}
