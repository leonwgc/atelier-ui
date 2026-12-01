import{t as e}from"./jsx-runtime-By92Zj0g.js";import{Et as t,Ot as n}from"./index-SovvIJ42.js";var r=e();function i(){let e=n({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,r.jsx)(t,{control:e.control,name:`studio`,render:({field:e,fieldState:t})=>(0,r.jsxs)(`label`,{children:[`Studio `,(0,r.jsx)(`input`,{value:String(e.value),onChange:e.onChange,onBlur:e.onBlur}),t.error?.message]})})}function a(){let e=n({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,r.jsx)(t,{control:e.control,name:`owner`,render:({field:e,fieldState:t})=>(0,r.jsxs)(`label`,{children:[`Owner `,(0,r.jsx)(`input`,{value:String(e.value),onChange:e.onChange,onBlur:e.onBlur}),t.error?.message]})})}function o(){let e=n({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,r.jsxs)(`form`,{onSubmit:e.handleSubmit(()=>{}),children:[(0,r.jsx)(t,{control:e.control,name:`studio`,render:({field:e,fieldState:t})=>(0,r.jsxs)(`label`,{children:[`Studio `,(0,r.jsx)(`input`,{value:String(e.value),onChange:e.onChange,onBlur:e.onBlur}),t.error?.message]}),rules:{required:`Required`}}),(0,r.jsx)(`button`,{children:`Validate`})]})}function s(){let e=n({defaultValues:{studio:`Aurora`,owner:`Luna`}});return(0,r.jsx)(t,{control:e.control,name:`studio`,render:({field:e})=>(0,r.jsxs)(`select`,{"aria-label":`Project`,value:String(e.value),onChange:e.onChange,children:[(0,r.jsx)(`option`,{children:`Aurora`}),(0,r.jsx)(`option`,{children:`Orion`})]})})}var c=[{prop:`control`,Demo:i,code:`import { Controller, useForm } from 'atelier-ui/form';

export default function ControlExample() {
  const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
  return (
    <Controller
      control={form.control}
      name="studio"
      render={({ field, fieldState }) => (
        <label>
          Studio <input value={String(field.value)} onChange={field.onChange} onBlur={field.onBlur} />
          {fieldState.error?.message}
        </label>
      )}
    />
  );
}`},{prop:`name`,Demo:a,code:`import { Controller, useForm } from 'atelier-ui/form';

export default function NameExample() {
  const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
  return (
    <Controller
      control={form.control}
      name="owner"
      render={({ field, fieldState }) => (
        <label>
          Owner <input value={String(field.value)} onChange={field.onChange} onBlur={field.onBlur} />
          {fieldState.error?.message}
        </label>
      )}
    />
  );
}`},{prop:`rules`,Demo:o,code:`import { Controller, useForm } from 'atelier-ui/form';

export default function RulesExample() {
  const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
  return (
    <form onSubmit={form.handleSubmit(() => {})}>
      <Controller
        control={form.control}
        name="studio"
        render={({ field, fieldState }) => (
          <label>
            Studio <input value={String(field.value)} onChange={field.onChange} onBlur={field.onBlur} />
            {fieldState.error?.message}
          </label>
        )}
        rules={{ required: 'Required' }}
      />
      <button>Validate</button>
    </form>
  );
}`},{prop:`render`,Demo:s,code:`import { Controller, useForm } from 'atelier-ui/form';

export default function RenderExample() {
  const form = useForm({ defaultValues: { studio: 'Aurora', owner: 'Luna' } });
  return (
    <Controller
      control={form.control}
      name="studio"
      render={({ field }) => (
        <select aria-label="Project" value={String(field.value)} onChange={field.onChange}>
          <option>Aurora</option>
          <option>Orion</option>
        </select>
      )}
    />
  );
}`}];export{c as default};