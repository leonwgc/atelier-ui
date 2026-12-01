import{t as e}from"./jsx-runtime-DdBOsK9k.js";import{t}from"./Button-QIkGqfpk.js";import{t as n}from"./Input-e_5LVrFh.js";import{t as r}from"./Select-K7f_PJyY.js";import{Ut as i,Vt as a}from"./index-Ccf7y596.js";var o=e();function s(){let e=i({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,o.jsx)(a,{control:e.control,name:`studio`,render:({field:e,fieldState:t})=>(0,o.jsx)(n,{label:`Studio`,value:String(e.value),onChange:e.onChange,onBlur:e.onBlur,error:t.error?.message})})}function c(){let e=i({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,o.jsx)(a,{control:e.control,name:`owner`,render:({field:e,fieldState:t})=>(0,o.jsx)(n,{label:`Owner`,value:String(e.value),onChange:e.onChange,onBlur:e.onBlur,error:t.error?.message})})}function l(){let e=i({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,o.jsxs)(`form`,{onSubmit:e.handleSubmit(()=>{}),children:[(0,o.jsx)(a,{control:e.control,name:`studio`,render:({field:e,fieldState:t})=>(0,o.jsx)(n,{label:`Studio`,value:String(e.value),onChange:e.onChange,onBlur:e.onBlur,error:t.error?.message}),rules:{required:`Required`}}),(0,o.jsx)(t,{type:`submit`,children:`Validate`})]})}function u(){let e=i({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,o.jsx)(a,{control:e.control,name:`studio`,render:({field:e})=>(0,o.jsx)(r,{label:`Project`,value:String(e.value),onChange:e.onChange,options:[{label:`Aurora`,value:`Aurora`},{label:`Orion`,value:`Orion`}]})})}var d=[{prop:`control`,Demo:s,code:`import { Input } from 'atelier-ui/input';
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