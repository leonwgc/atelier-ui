import{t as e}from"./jsx-runtime-DdBOsK9k.js";import{t}from"./Button-QIkGqfpk.js";import{F as n}from"./index-Xcosv4wj.js";var r=e();function i(){return(0,r.jsx)(n,{actions:[(0,r.jsx)(t,{type:`button`,children:`Edit`},`edit`)],children:`Aurora Studio`})}function a(){return(0,r.jsx)(n,{extra:(0,r.jsx)(`small`,{children:`Owner`}),children:`Aurora Studio`})}function o(){return(0,r.jsx)(n,{children:(0,r.jsx)(`strong`,{children:`Aurora Studio`})})}var s=[{prop:`actions`,Demo:i,code:`import { Button } from 'atelier-ui/button';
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