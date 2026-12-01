import{t as e}from"./jsx-runtime-DdBOsK9k.js";import{t}from"./Button-QIkGqfpk.js";import{Bt as n}from"./index-Ccf7y596.js";var r=e();function i(){let{message:e}=n.useApp();return(0,r.jsx)(t,{onClick:()=>e.success(`Saved`),children:`Save`})}function a(){return(0,r.jsx)(n,{children:(0,r.jsx)(i,{})})}function o(){return(0,r.jsx)(n,{component:!1,children:(0,r.jsx)(i,{})})}function s(){return(0,r.jsx)(n,{message:{duration:1200},children:(0,r.jsx)(i,{})})}function c(){let{notification:e}=n.useApp();return(0,r.jsx)(t,{onClick:()=>e.info({title:`Build complete`}),children:`Show notification`})}function l(){return(0,r.jsx)(n,{notification:{placement:`bottom-left`,duration:5e3},children:(0,r.jsx)(c,{})})}var u=[{prop:`children`,Demo:a,code:`import { App } from 'atelier-ui/app';
import { Button } from 'atelier-ui/button';

function SaveButton() {
  const { message } = App.useApp();
  return <Button onClick={() => message.success('Saved')}>Save</Button>;
}

export default function ChildrenExample() {
  return <App><SaveButton /></App>;
}`},{prop:`component`,Demo:o,code:`import { App } from 'atelier-ui/app';
import { Button } from 'atelier-ui/button';

function SaveButton() {
  const { message } = App.useApp();
  return <Button onClick={() => message.success('Saved')}>Save</Button>;
}

export default function ComponentExample() {
  return <App component={false}><SaveButton /></App>;
}`},{prop:`message`,Demo:s,code:`import { App } from 'atelier-ui/app';
import { Button } from 'atelier-ui/button';

function SaveButton() {
  const { message } = App.useApp();
  return <Button onClick={() => message.success('Saved')}>Save</Button>;
}

export default function MessageExample() {
  return <App message={{ duration: 1200 }}><SaveButton /></App>;
}`},{prop:`notification`,Demo:l,code:`import { App } from 'atelier-ui/app';
import { Button } from 'atelier-ui/button';

function NotifyButton() {
  const { notification } = App.useApp();
  return <Button onClick={() => notification.info({ title: 'Build complete' })}>Show notification</Button>;
}

export default function NotificationExample() {
  return <App notification={{ placement: 'bottom-left', duration: 5000 }}><NotifyButton /></App>;
}`}];export{u as default};