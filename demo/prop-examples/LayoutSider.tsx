import { LayoutSider, Layout } from '../../src/entries/layout';

export function ChildrenExample() {
  return (
    <Layout>
      <LayoutSider>
        <strong>Aurora Studio</strong>
      </LayoutSider>
    </Layout>
  );
}

export function WidthExample() {
  return (
    <Layout>
      <LayoutSider width={100}>Aurora Studio</LayoutSider>
    </Layout>
  );
}
