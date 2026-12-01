import{t as e}from"./jsx-runtime-CYGnTMa3.js";import{Dt as t,Ot as n,cn as r,kt as i}from"./index-DklxuPHj.js";var a=e();function o(){let e=i();return(0,a.jsx)(r,{label:`Studio`,...e.register(`studio`)})}function s(){let{control:e}=n({defaultValues:{studio:`Aurora`}});return(0,a.jsx)(t,{control:e,children:(0,a.jsx)(o,{})})}function c(){let{control:e}=n({defaultValues:{studio:`Aurora`}});return(0,a.jsx)(t,{control:e,children:(0,a.jsxs)(`fieldset`,{children:[(0,a.jsx)(`legend`,{children:`Workspace`}),(0,a.jsx)(o,{})]})})}var l=[{prop:`control`,Demo:s,code:`import { Input } from 'atelier-ui/input';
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