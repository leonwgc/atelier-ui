import { useState } from 'react';
import { ConfigProvider } from '../../src/entries/config-provider';
import { Pagination } from '../../src/entries/pagination';
import { Button } from '../../src/entries/button';
import { enUS } from '../../src/entries/locale';

export function ColorSchemeExample() {
  const choices = ['dark', 'light'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        colorScheme{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <ConfigProvider colorScheme={choices[choice]}>
        <Button variant="primary">Aurora</Button>
      </ConfigProvider>
    </>
  );
}

export function ChildrenExample() {
  const [page, setPage] = useState(1);
  return (
    <ConfigProvider>
      <>
        <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
        <Button variant="primary">Studio</Button>
      </>
    </ConfigProvider>
  );
}

export function PrefixClsExample() {
  const [page, setPage] = useState(1);
  return (
    <>
      <style>{'.studio-config { outline: 2px dashed rebeccapurple; outline-offset: 2px; }'}</style>
      <ConfigProvider prefixCls="studio">
        <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
      </ConfigProvider>
    </>
  );
}

export function DirectionExample() {
  const [page, setPage] = useState(1);
  const choices = ['rtl', 'ltr'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        direction{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <ConfigProvider direction={choices[choice]}>
        <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
      </ConfigProvider>
    </>
  );
}

export function SizeExample() {
  const choices = ['small', 'middle', 'large'] as const;
  const [choice, setChoice] = useState(0);
  return (
    <>
      <label>
        size{' '}
        <select value={choice} onChange={(event) => setChoice(Number(event.target.value))}>
          {choices.map((item, index) => (
            <option key={String(item)} value={index}>
              {String(item)}
            </option>
          ))}
        </select>
      </label>
      <ConfigProvider size={choices[choice]}>
        <Button>Studio</Button>
      </ConfigProvider>
    </>
  );
}

export function LocaleExample() {
  const [page, setPage] = useState(1);
  return (
    <ConfigProvider locale="en-US">
      <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
    </ConfigProvider>
  );
}

export function LocalesExample() {
  const [page, setPage] = useState(1);
  return (
    <ConfigProvider locale="studio" locales={{ studio: { ...enUS, locale: 'studio' } }}>
      <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
    </ConfigProvider>
  );
}

export function MessagesExample() {
  const [page, setPage] = useState(1);
  return (
    <ConfigProvider messages={{ 'pagination.total': 'Records: {total}' }}>
      <Pagination current={page} pageSize={10} total={24} onChange={setPage} />
    </ConfigProvider>
  );
}

export function ThemeExample() {
  return (
    <ConfigProvider theme={{ primaryColor: '#27816a' }}>
      <Button variant="primary">Aurora</Button>
    </ConfigProvider>
  );
}
