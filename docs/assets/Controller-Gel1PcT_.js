import{t as e}from"./jsx-runtime-CYGnTMa3.js";import{t}from"./Select-NaKR51CS.js";import{Et as n,Ot as r,cn as i,ln as a}from"./index-DklxuPHj.js";var o=e();function s(){let e=r({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,o.jsx)(n,{control:e.control,name:`studio`,render:({field:e,fieldState:t})=>(0,o.jsx)(i,{label:`Studio`,value:String(e.value),onChange:e.onChange,onBlur:e.onBlur,error:t.error?.message})})}function c(){let e=r({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,o.jsx)(n,{control:e.control,name:`owner`,render:({field:e,fieldState:t})=>(0,o.jsx)(i,{label:`Owner`,value:String(e.value),onChange:e.onChange,onBlur:e.onBlur,error:t.error?.message})})}function l(){let e=r({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,o.jsxs)(`form`,{onSubmit:e.handleSubmit(()=>{}),children:[(0,o.jsx)(n,{control:e.control,name:`studio`,render:({field:e,fieldState:t})=>(0,o.jsx)(i,{label:`Studio`,value:String(e.value),onChange:e.onChange,onBlur:e.onBlur,error:t.error?.message}),rules:{required:`Required`}}),(0,o.jsx)(a,{type:`submit`,children:`Validate`})]})}function u(){let e=r({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,o.jsx)(n,{control:e.control,name:`studio`,render:({field:e})=>(0,o.jsx)(t,{label:`Project`,value:String(e.value),onChange:e.onChange,options:[{label:`Aurora`,value:`Aurora`},{label:`Orion`,value:`Orion`}]})})}var d=[{prop:`control`,Demo:s,code:`import { Input } from 'atelier-ui/input';
import { Controller, useForm } from 'atelier-ui/form';

export default function ControlExample() {
  const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
  return (
    <Controller
      control={form.control}
      name="studio"
      render={({ field, fieldState }) => (
        <Input label="Studio" value={String(field.value)} onChange={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} />
      )}
    />
  );
}`},{prop:`name`,Demo:c,code:`import { Input } from 'atelier-ui/input';
import { Controller, useForm } from 'atelier-ui/form';

export default function NameExample() {
  const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
  return (
    <Controller
      control={form.control}
      name="owner"
      render={({ field, fieldState }) => (
        <Input label="Owner" value={String(field.value)} onChange={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} />
      )}
    />
  );
}`},{prop:`rules`,Demo:l,code:`import { Button } from 'atelier-ui/button';
import { Input } from 'atelier-ui/input';
import { Controller, useForm } from 'atelier-ui/form';

export default function RulesExample() {
  const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
  return (
    <form onSubmit={form.handleSubmit(() => {})}>
      <Controller
        control={form.control}
        name="studio"
        render={({ field, fieldState }) => (
          <Input label="Studio" value={String(field.value)} onChange={field.onChange} onBlur={field.onBlur} error={fieldState.error?.message} />
        )}
        rules={{ required: 'Required' }}
      />
      <Button type="submit">Validate</Button>
    </form>
  );
}`},{prop:`render`,Demo:u,code:`import { Select } from 'atelier-ui/select';
import { Controller, useForm } from 'atelier-ui/form';

export default function RenderExample() {
  const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
  return (
    <Controller
      control={form.control}
      name="studio"
      render={({ field }) => (
        <Select label="Project" value={String(field.value)} onChange={field.onChange}
          options={[{ label: 'Aurora', value: 'Aurora' }, { label: 'Orion', value: 'Orion' }]} />
      )}
    />
  );
}`}];export{d as default};