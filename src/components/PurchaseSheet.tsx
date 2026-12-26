import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';

export function PurchaseSheet({ title, children, footer, onClose }: {
  title: string;
  children: ReactNode;
  footer: ReactNode;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => event.stopPropagation()}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="purchase-dialog fixed inset-x-0 top-auto bottom-0 m-0 max-h-[90dvh] w-full max-w-none rounded-t-[1.75rem] bg-white text-ink shadow-2xl backdrop:bg-black/45 sm:inset-0 sm:m-auto sm:max-w-lg sm:rounded-[1.75rem]"
    >
      <div className="flex max-h-[90dvh] flex-col">
        <header className="shrink-0 px-5 pt-2.5 sm:px-7 sm:pt-4">
          <div aria-hidden="true" className="mx-auto mb-2 h-1 w-10 rounded-full bg-crimson/10 sm:hidden" />
          <div className="flex items-center justify-between gap-3 pb-2">
            <h2 id={titleId} className="font-serif text-[1.85rem] leading-tight">{title}</h2>
            <button type="button" aria-label="Close" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-cream">
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-4 sm:px-7">{children}</div>
        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-crimson/10 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
          {footer}
        </footer>
      </div>
    </dialog>
  );
}
