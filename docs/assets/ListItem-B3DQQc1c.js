import{t as e}from"./jsx-runtime-By92Zj0g.js";import{L as t}from"./index-DP0TTGnL.js";var n=e();function r(){return(0,n.jsx)(t,{actions:[(0,n.jsx)(`button`,{type:`button`,children:`Edit`},`edit`)],children:`Aurora Studio`})}function i(){return(0,n.jsx)(t,{extra:(0,n.jsx)(`small`,{children:`Owner`}),children:`Aurora Studio`})}function a(){return(0,n.jsx)(t,{children:(0,n.jsx)(`strong`,{children:`Aurora Studio`})})}var o=[{prop:`actions`,Demo:r,code:`import { ListItem } from 'atelier-ui/list';

export default function ActionsExample() {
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
}`},{prop:`extra`,Demo:i,code:`import { ListItem } from 'atelier-ui/list';

export default function ExtraExample() {
  return <ListItem extra={<small>Owner</small>}>Aurora Studio</ListItem>;
}`},{prop:`children`,Demo:a,code:`import { ListItem } from 'atelier-ui/list';

export default function ChildrenExample() {
  return (
    <ListItem>
      <strong>Aurora Studio</strong>
    </ListItem>
  );
}`}];export{o as default};