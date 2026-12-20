import { SealWarningIcon } from '@phosphor-icons/react';
import React, { useState, type PropsWithChildren } from 'react';
import { cn } from '../utils';

type ToastMessage = {
  type: 'danger' | 'warning' | 'info';
  msg: string;
};

export type TypeToastContext = {
  toastObject: ToastMessage | null;
  toast: React.Dispatch<React.SetStateAction<ToastMessage | null>>;
};

export const ToastContext = React.createContext<TypeToastContext | null>(null);

export default function ToastProvider({ children }: PropsWithChildren) {
  const [toastObject, toast] = useState<ToastMessage | null>(null);

  return (
    <ToastContext.Provider value={{ toastObject, toast }}>
      <div
        onAnimationEnd={() => toast(null)}
        className={cn(
          'translate-x-full absolute top-0 right-0 flex justify-center items-center space-x-2 px-4 py-2 bg-panel border border-border text-red-400',
          toastObject && 'animate-slide-in',
          toastObject?.type == 'danger' && 'text-red-400',
          toastObject?.type == 'warning' && 'text-amber-500',
          toastObject?.type == 'info' && 'text-cyan-500',
        )}
      >
        <SealWarningIcon size={23} />
        <span className="text-sm text-inherit font-medium">
          {toastObject && toastObject.msg}
        </span>
      </div>
      {children}
    </ToastContext.Provider>
  );
}
