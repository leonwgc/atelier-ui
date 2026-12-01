import { useState } from 'react';
import { Modal } from '../../src/entries/modal';

export function OpenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal title="Projects" open={open} onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        Aurora Studio
      </Modal>
    </>
  );
}

export function TitleExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal title="Project settings" open={open} onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        Aurora Studio
      </Modal>
    </>
  );
}

export function DescriptionExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        description="Aurora Studio"
      >
        Aurora Studio
      </Modal>
    </>
  );
}

export function OnCloseExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => {
          setOpen(false);
          setResult('onClose');
        }}
        onOk={() => setOpen(false)}
      >
        Aurora Studio
      </Modal>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OnOkExample() {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState('');
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => {
          setOpen(false);
          setResult('onOk');
        }}
      >
        Aurora Studio
      </Modal>
      <output aria-live="polite">{result || '—'}</output>
    </>
  );
}

export function OkTextExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        okText="Publish"
      >
        Aurora Studio
      </Modal>
    </>
  );
}

export function CancelTextExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        cancelText="Keep draft"
      >
        Aurora Studio
      </Modal>
    </>
  );
}

export function ConfirmLoadingExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        confirmLoading
      </label>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        confirmLoading={enabled}
      >
        Aurora Studio
      </Modal>
    </>
  );
}

export function FooterExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        footer={<small>Aurora Studio</small>}
      >
        Aurora Studio
      </Modal>
    </>
  );
}

export function MaskClosableExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        maskClosable
      </label>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        maskClosable={enabled}
      >
        Aurora Studio
      </Modal>
    </>
  );
}

export function CloseOnEscapeExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <label>
        <input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} />{' '}
        closeOnEscape
      </label>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        closeOnEscape={enabled}
      >
        Aurora Studio
      </Modal>
    </>
  );
}

export function WidthExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal
        title="Projects"
        open={open}
        onClose={() => setOpen(false)}
        onOk={() => setOpen(false)}
        width={320}
      >
        Aurora Studio
      </Modal>
    </>
  );
}

export function ChildrenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </button>
      <Modal title="Projects" open={open} onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        <strong>Aurora Studio</strong>
      </Modal>
    </>
  );
}
