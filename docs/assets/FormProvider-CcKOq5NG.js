import{t as e}from"./jsx-runtime-DdBOsK9k.js";import{t}from"./Input-e_5LVrFh.js";import{Gt as n,Kt as r,qt as i}from"./index-Xcosv4wj.js";var a=e();function o(){let e=i();return(0,a.jsx)(t,{label:`Studio`,...e.register(`studio`)})}function s(){let{control:e}=r({defaultValues:{studio:`Aurora`}});return(0,a.jsx)(n,{control:e,children:(0,a.jsx)(o,{})})}function c(){let{control:e}=r({defaultValues:{studio:`Aurora`}});return(0,a.jsx)(n,{control:e,children:(0,a.jsxs)(`fieldset`,{children:[(0,a.jsx)(`legend`,{children:`Workspace`}),(0,a.jsx)(o,{})]})})}var l=[{prop:`control`,Demo:s,code:`import { Input } from 'atelier-ui/input';
import { FormProvider, useForm, useFormContext } from 'atelier-ui/form';

function StudioField() {
  const form = useFormContext<{ studio: string }>();
  return <Input label="Studio" {...form.register('studio')} />;
}

export default function ControlExample() {
  const { control } = useForm({ defaultValues: { studio: 'Aurora' } });
  return (
    <FormProvider control={control}>
      <StudioField />
    </FormProvider>
  );
}`},{prop:`children`,Demo:c,code:`import { Input } from 'atelier-ui/input';
import { FormProvider, useForm, useFormContext } from 'atelier-ui/form';

function StudioField() {
  const form = useFormContext<{ studio: string }>();
  return <Input label="Studio" {...form.register('studio')} />;
}

export default function ChildrenExample() {
  const { control } = useForm({ defaultValues: { studio: 'Aurora' } });
  return (
    <FormProvider control={control}>
      <fieldset>
        <legend>Workspace</legend>
        <StudioField />
      </fieldset>
    </FormProvider>
  );
}`}];export{l as default};