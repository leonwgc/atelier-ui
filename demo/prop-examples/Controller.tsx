import { Button } from '../../src/entries/button';
import { Select } from '../../src/entries/select';
import { Input } from '../../src/entries/input';
import { Controller, useForm } from '../../src/entries/form';

export function ControlExample() {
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
}

export function NameExample() {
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
}

export function RulesExample() {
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
}

export function RenderExample() {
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
}
