import { Button } from '../../src/entries/button';
import { ListItem } from '../../src/entries/list';

export function ActionsExample() {
  return (
    <ListItem
      actions={[
        <Button key="edit" type="button">
          Edit
        </Button>,
      ]}
    >
      Aurora Studio
    </ListItem>
  );
}

export function ExtraExample() {
  return <ListItem extra={<small>Owner</small>}>Aurora Studio</ListItem>;
}

export function ChildrenExample() {
  return (
    <ListItem>
      <strong>Aurora Studio</strong>
    </ListItem>
  );
}
