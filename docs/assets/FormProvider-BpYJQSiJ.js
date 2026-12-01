import{t as e}from"./jsx-runtime-By92Zj0g.js";import{Dt as t,Ot as n,kt as r}from"./index-DP0TTGnL.js";var i=e();function a(){let e=r();return(0,i.jsx)(`input`,{"aria-label":`Studio`,...e.register(`studio`)})}function o(){let{control:e}=n({defaultValues:{studio:`Aurora`}});return(0,i.jsx)(t,{control:e,children:(0,i.jsx)(a,{})})}function s(){let{control:e}=n({defaultValues:{studio:`Aurora`}});return(0,i.jsx)(t,{control:e,children:(0,i.jsxs)(`fieldset`,{children:[(0,i.jsx)(`legend`,{children:`Workspace`}),(0,i.jsx)(a,{})]})})}var c=[{prop:`control`,Demo:o,code:`import { FormProvider, useForm, useFormContext } from 'atelier-ui/form';

function StudioField() {
  const form = useFormContext<{ studio: string }>();
  return <input aria-label="Studio" {...form.register('studio')} />;
}

export default function ControlExample() {
  const { control } = useForm({ defaultValues: { studio: 'Aurora' } });
  return (
    <FormProvider control={control}>
      <StudioField />
    </FormProvider>
  );
}`},{prop:`children`,Demo:s,code:`import { FormProvider, useForm, useFormContext } from 'atelier-ui/form';

function StudioField() {
  const form = useFormContext<{ studio: string }>();
  return <input aria-label="Studio" {...form.register('studio')} />;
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
}`}];export{c as default};