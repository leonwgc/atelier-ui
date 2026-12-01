import { useState } from 'react';
import { Button } from '../../src/entries/button';
import { Checkbox } from '../../src/entries/checkbox';
import { Modal } from '../../src/entries/modal';

export function OpenExample() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        confirmLoading
      </Checkbox>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        maskClosable
      </Checkbox>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Checkbox checked={enabled} onChange={event => setEnabled(event.target.checked)}>
        closeOnEscape
      </Checkbox>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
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
      <Button type="button" onClick={() => setOpen((current) => !current)}>
        Open
      </Button>
      <Modal title="Projects" open={open} onClose={() => setOpen(false)} onOk={() => setOpen(false)}>
        <strong>Aurora Studio</strong>
      </Modal>
    </>
  );
}
