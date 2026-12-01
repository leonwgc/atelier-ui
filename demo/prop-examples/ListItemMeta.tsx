import { ListItemMeta } from '../../src/entries/list';

export function AvatarExample() {
  return <ListItemMeta title="Aurora" avatar={<span>LC</span>} />;
}

export function TitleExample() {
  return <ListItemMeta title="Project settings" />;
}

export function DescriptionExample() {
  return <ListItemMeta title="Aurora" description="Aurora Studio" />;
}
