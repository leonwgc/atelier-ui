import { useState } from 'react';
import { InputSearch } from '../../src/entries/input-search';
import { useDemoLocale } from '../locale';

const components = ['Checkbox', 'Radio', 'Switch', 'InputSearch', 'InputPassword'];

export default function ComponentSearch() {
  const { t: dt } = useDemoLocale();
  const [query, setQuery] = useState('');
  const matches = components.filter(name => name.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="selection-block">
    <InputSearch label={dt('搜索组件')} placeholder="Input" buttonLabel={dt('搜索')} onSearch={setQuery} />
    <output aria-live="polite">{matches.join(' · ') || dt('无匹配组件')}</output>
  </div>;
}
