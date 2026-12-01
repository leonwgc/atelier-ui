import { Button } from '../src/entries/button';
import { lazy, Suspense, useState, type ComponentType } from 'react';
import { useDemoLocale } from './locale';
import { Select } from '../src/entries/select';
import { CodeBlock } from './shared';

interface PropExample {
  prop: string;
  Demo: ComponentType;
  code: string;
}

const modules = import.meta.glob<PropExample[]>('./prop-examples/*.tsx', { query: '?prop-examples', import: 'default' });

const groupedPages: Record<string, string[]> = {
  form: ['Controller', 'FormProvider'],
  buttons: ['Button'],
  inputs: ['Input', 'Textarea'],
  colorPicker: ['ColorPicker', 'GradientPicker'],
  datePicker: ['DatePicker', 'RangePicker', 'MultiplePicker'],
  timePicker: ['TimePicker', 'TimeRangePicker'],
  checkbox: ['Checkbox', 'CheckboxGroup'],
  radio: ['Radio', 'RadioGroup'],
  selection: ['Checkbox', 'CheckboxGroup', 'Radio', 'RadioGroup', 'Switch'],
  feedback: ['Modal'],
  floatButton: ['FloatButton', 'FloatButtonGroup', 'BackTop'],
  grid: ['Grid', 'GridCol'],
  layout: ['Layout', 'LayoutHeader', 'LayoutSider', 'LayoutContent', 'LayoutFooter'],
  typography: ['Typography', 'Title', 'Text', 'Paragraph', 'Link'],
  statistic: ['Statistic', 'Countdown'],
  image: ['Image', 'ImagePreviewGroup'],
  list: ['List', 'ListItem', 'ListItemMeta'],
  splitter: ['Splitter', 'SplitterPanel'],
  qrcode: ['QRCode'],
};

function Preview({ example }: { example: PropExample }) {
  const { t } = useDemoLocale();
  const [revision, setRevision] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const { Demo, code } = example;
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus('已复制');
    } catch {
      setShowCode(true);
      setCopyStatus('请选择源码并复制');
    }
  }
  return <>
    <div className="example-card__preview prop-demo__preview"><Demo key={revision} /></div>
    <div className="prop-demo__actions">
      <Button size="sm" className="code-toggle" onClick={() => setRevision(value => value + 1)}>{t('重新运行')}</Button>
      <Button size="sm" className="code-toggle" aria-expanded={showCode} onClick={() => setShowCode(value => !value)}>{t(showCode ? '收起代码' : '查看完整代码')}</Button>
      <Button size="sm" className="code-toggle" onClick={copy}>{t('复制代码')}</Button>
      <span role="status">{t(copyStatus)}</span>
    </div>
    {showCode && <CodeBlock code={code} translate={false} />}
  </>;
}

interface ComponentExamples { name: string; examples: PropExample[] }

function Explorer({ groups }: { groups: ComponentExamples[] }) {
  const { t } = useDemoLocale();
  const [selection, setSelection] = useState('');
  const [component, prop] = selection.split('.');
  const example = groups.find(group => group.name === component)?.examples.find(item => item.prop === prop);
  return <section className="example-card prop-demo">
    <Select className="prop-demo__picker" size="sm" label={t('属性示例')} placeholder={t('选择属性')}
      value={selection} onChange={value => setSelection(String(value))} allowClear
      options={groups.map(group => ({
        label: group.name,
        options: group.examples.map(({ prop }) => {
          const name = group.name + '.' + prop;
          return { value: name, label: name };
        }),
      }))} />
    {example && <Preview key={selection} example={example} />}
  </section>;
}

function loadPage(names: string[]) {
  return lazy(async () => {
    const groups = await Promise.all(names.map(async name => ({
      name, examples: await modules[`./prop-examples/${name}.tsx`](),
    })));
    return { default: () => <Explorer groups={groups} /> };
  });
}

const pages = new Map<string, ReturnType<typeof loadPage>>();

export function PropExamples({ page }: { page: string }) {
  const { t } = useDemoLocale();
  if (page === 'overview') return null;
  let Page = pages.get(page);
  if (!Page) {
    Page = loadPage(groupedPages[page] ?? [page.charAt(0).toUpperCase() + page.slice(1)]);
    pages.set(page, Page);
  }
  return <Suspense fallback={<p role="status">{t('正在加载属性示例')}</p>}><Page /></Suspense>;
}
