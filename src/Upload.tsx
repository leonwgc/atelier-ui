import { useLocale } from './locale';
import { useEffect, useId, useRef, useState, type DragEvent, type HTMLAttributes } from 'react';
import './styles/theme.css';
import './styles/upload.css';
import { cx } from './utils';
import { Progress } from './Progress';
import { Image } from './Image';

export interface UploadRequest {
  file: File;
  signal: AbortSignal;
  onProgress: (percent: number) => void;
}

interface UploadItem {
  id: number;
  file: File;
  status?: 'uploading' | 'done' | 'error';
  percent: number;
}

export interface UploadProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  accept?: string;
  multiple?: boolean;
  maxCount?: number;
  directory?: boolean;
  pastable?: boolean;
  listType?: 'text' | 'picture';
  customRequest?: (request: UploadRequest) => Promise<void>;
  disabled?: boolean;
  onChange?: (files: File[]) => void;
}

function UploadThumbnail({ file }: { file: File }) {
  const [src, setSrc] = useState('');
  useEffect(() => {
    const url = URL.createObjectURL(file);
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return src ? <Image src={src} alt={file.name} width={60} height={60} fit="cover" preview /> : null;
}

export function Upload({
  accept, multiple = false, directory = false, pastable = false, listType = 'text', maxCount, customRequest,
  disabled = false, onChange, onDrop, onPaste, onDragOver, className, ...props
}: UploadProps) {
  const { t } = useLocale();

  const allowMultiple = multiple || directory;
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<UploadItem[]>([]);
  const nextId = useRef(0);
  const requests = useRef(new Map<number, AbortController>());
  useEffect(() => {
    const active = requests.current;
    return () => { active.forEach(controller => controller.abort()); active.clear(); };
  }, []);

  const cancel = (id: number) => {
    requests.current.get(id)?.abort();
    requests.current.delete(id);
  };
  const upload = async (item: UploadItem) => {
    if (!customRequest) return;
    cancel(item.id);
    const controller = new AbortController();
    requests.current.set(item.id, controller);
    const update = (status: UploadItem['status'], percent: number) => {
      if (!controller.signal.aborted && requests.current.get(item.id) === controller) {
        setItems(current => current.map(row => row.id === item.id ? { ...row, status, percent } : row));
      }
    };
    update('uploading', 0);
    try {
      await customRequest({
        file: item.file, signal: controller.signal,
        onProgress: percent => { if (Number.isFinite(percent)) update('uploading', Math.min(100, Math.max(0, percent))); },
      });
      update('done', 100);
    } catch {
      update('error', 0);
    } finally {
      if (requests.current.get(item.id) === controller) requests.current.delete(item.id);
    }
  };
  const updateFiles = (incoming: File[]) => {
    const acceptedTypes = accept?.split(',').map((type) => type.trim().toLowerCase()).filter(Boolean) ?? [];
    const acceptedFiles = acceptedTypes.length ? incoming.filter((file) => acceptedTypes.some((type) => (
      type.startsWith('.') ? file.name.toLowerCase().endsWith(type)
        : type.endsWith('/*') ? file.type.toLowerCase().startsWith(type.slice(0, -1))
          : file.type.toLowerCase() === type
    ))) : incoming;
    if (!acceptedFiles.length) return;
    const limit = Math.max(0, Math.floor(maxCount ?? Infinity));
    const previous = allowMultiple && limit !== 1 ? items : [];
    const added = acceptedFiles.slice(0, Math.max(0, (allowMultiple ? limit : Math.min(limit, 1)) - previous.length))
      .map(file => ({ id: ++nextId.current, file, percent: 0 }));
    const next = [...previous.slice(0, limit), ...added];
    items.filter(item => !next.includes(item)).forEach(item => cancel(item.id));
    setItems(next);
    onChange?.(next.map(item => item.file));
    added.forEach(item => void upload(item));
  };
  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    onDrop?.(event);
    if (!disabled) updateFiles(Array.from(event.dataTransfer.files));
  };
  return <div {...props} className={cx('at-upload', disabled && 'at-upload--disabled', className)} onDragOver={(event) => { event.preventDefault(); onDragOver?.(event); }} onDrop={handleDrop}
      onPaste={event => {
        onPaste?.(event);
        if (!pastable || disabled || event.defaultPrevented || !event.clipboardData.files.length) return;
        event.preventDefault();
        updateFiles(Array.from(event.clipboardData.files));
      }}>
    <input ref={inputRef} id={inputId} className="at-upload__input" type="file" aria-label={t('upload.choose')} accept={accept} multiple={allowMultiple} {...(directory && { webkitdirectory: '' })} disabled={disabled} onChange={(event) => { updateFiles(Array.from(event.currentTarget.files ?? [])); event.currentTarget.value = ''; }} />
    <div className="at-upload__prompt"><span className="at-upload__icon" aria-hidden="true">↑</span><div><strong>{t('upload.prompt')}{' '}<button type="button" disabled={disabled} onClick={() => inputRef.current?.click()}>{t('upload.choose')}</button></strong><span>{accept ? t('upload.accept', { accept }) : t('upload.hint')}</span></div></div>
    {items.length > 0 && <ul className="at-upload__list" aria-label={t('upload.selected')}>{items.map(item => (
      <li key={item.id}>
        {listType === 'picture' && item.file.type.startsWith('image/') && <UploadThumbnail file={item.file} />}
        <span className="at-upload__file">
          {directory && item.file.webkitRelativePath || item.file.name}
          {item.status === 'uploading' && <Progress percent={item.percent} />}
          {item.status === 'done' && <small role="status">{t('upload.done')}</small>}
          {item.status === 'error' && <small role="alert">{t('upload.failed')}</small>}
        </span>
        {item.status === 'error' && customRequest && <button type="button" disabled={disabled} onClick={() => void upload(item)}>{t('upload.retry')}</button>}
        <button type="button" disabled={disabled} aria-label={t('common.removeItem', { name: item.file.name })} onClick={() => {
          cancel(item.id);
          const next = items.filter(row => row.id !== item.id);
          setItems(next);
          onChange?.(next.map(row => row.file));
        }}>{t('common.remove')}</button>
      </li>
    ))}</ul>}
  </div>;
}
