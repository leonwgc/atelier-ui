import { ListItem } from '../../src/entries/list';

export function ActionsExample() {
  return (
    <ListItem
      actions={[
        <button key="edit" type="button">
          Edit
        </button>,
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
