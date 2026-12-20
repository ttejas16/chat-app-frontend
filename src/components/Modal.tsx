import { useEffect, useRef, type PropsWithChildren } from 'react';
import { X } from '@phosphor-icons/react';
import Button from './Button';

type Props = PropsWithChildren<{
  label: string;
  visible: boolean;
  onClose: (visible: boolean) => void;
}>;

function Modal({ label, visible, onClose, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (visible && !dialog.current?.open) dialog.current?.showModal();
    if (!visible && dialog.current?.open) dialog.current?.close();
  }, [visible]);

  return (
    <dialog
      ref={dialog}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-32px)] w-[min(480px,calc(100%-32px))] overflow-y-auto border border-strong bg-surface p-9 max-sm:p-6 text-foreground shadow-[8px_8px_0_var(--color-shadow)] backdrop:bg-overlay"
      aria-label={label}
      onCancel={() => onClose(false)}
      onClose={() => onClose(false)}
    >
      <Button
        icon={X}
        className="absolute top-2 right-2"
        aria-label="Close dialog"
        onClick={() => onClose(false)}
      />
      {children}
    </dialog>
  );
}

export default Modal;
