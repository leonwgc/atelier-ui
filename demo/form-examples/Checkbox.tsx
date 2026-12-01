import { useState } from 'react';
import { Checkbox, CheckboxGroup } from '../../src/entries/checkbox';
import { useDemoLocale } from '../locale';

export default function TopicPreferences() {
  const { t: dt } = useDemoLocale();
  const options = [
    { value: 'design', label: dt('产品设计') },
    { value: 'engineering', label: dt('工程实践') },
    { value: 'team', label: dt('团队管理') },
  ];
  const [topics, setTopics] = useState(['design']);
  return <div className="selection-block">
    <Checkbox checked={topics.length === options.length}
      indeterminate={topics.length > 0 && topics.length < options.length}
      onChange={event => setTopics(event.target.checked ? options.map(option => option.value) : [])}>
      {dt('全选')}
    </Checkbox>
    <CheckboxGroup aria-label={dt('兴趣主题')} name="topic" options={options} value={topics} onChange={setTopics} />
  </div>;
}
