import { Input } from '../../src/entries/input';
import { FormProvider, useForm, useFormContext } from '../../src/entries/form';

function StudioField() {
  const form = useFormContext<{ studio: string }>();
  return <Input label="Studio" {...form.register('studio')} />;
}

export function ControlExample() {
  const { control } = useForm({ defaultValues: { studio: 'Aurora' } });
  return (
    <FormProvider control={control}>
      <StudioField />
    </FormProvider>
  );
}

export function ChildrenExample() {
  const { control } = useForm({ defaultValues: { studio: 'Aurora' } });
  return (
    <FormProvider control={control}>
      <fieldset>
        <legend>Workspace</legend>
        <StudioField />
      </fieldset>
    </FormProvider>
  );
}
