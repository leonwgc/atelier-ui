import { Controller, useForm } from '../../src/entries/form';

export function ControlExample() {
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
}

export function NameExample() {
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
}

export function RulesExample() {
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
}

export function RenderExample() {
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
}
