import{t as e}from"./jsx-runtime-CYGnTMa3.js";import{L as t,ln as n}from"./index-DklxuPHj.js";var r=e();function i(){return(0,r.jsx)(t,{actions:[(0,r.jsx)(n,{type:`button`,children:`Edit`},`edit`)],children:`Aurora Studio`})}function a(){return(0,r.jsx)(t,{extra:(0,r.jsx)(`small`,{children:`Owner`}),children:`Aurora Studio`})}function o(){return(0,r.jsx)(t,{children:(0,r.jsx)(`strong`,{children:`Aurora Studio`})})}var s=[{prop:`actions`,Demo:i,code:`import { Button } from 'atelier-ui/button';
import { ListItem } from 'atelier-ui/list';

export default function ActionsExample() {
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
}`},{prop:`extra`,Demo:a,code:`import { ListItem } from 'atelier-ui/list';

export default function ExtraExample() {
  return <ListItem extra={<small>Owner</small>}>Aurora Studio</ListItem>;
}`},{prop:`children`,Demo:o,code:`import { ListItem } from 'atelier-ui/list';

export default function ChildrenExample() {
  return (
    <ListItem>
      <strong>Aurora Studio</strong>
    </ListItem>
  );
}`}];export{s as default};