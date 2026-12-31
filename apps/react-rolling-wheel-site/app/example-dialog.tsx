import React from "react";

export function ExampleDialog({
  children,
  preview,
  title,
}: {
  children: React.ReactNode;
  preview: React.ReactNode;
  title: string;
}) {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <div className="relative">
        {preview}
        <button
          aria-haspopup="dialog"
          aria-label={`Open ${title}`}
          className="absolute inset-0 flex w-full cursor-zoom-in touch-manipulation justify-end rounded-2xl group-[section]/diagram:inset-s-auto group-[section]/diagram:inset-be-auto group-[section]/diagram:z-2 group-[section]/diagram:size-13 hover:outline-2 hover:outline-primary active:translate-y-px"
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
          type="button"
        >
          <span className="absolute inset-e-2.5 inset-bs-2.5 grid size-8 place-items-center rounded-[10px] bg-card outline outline-line group-[section]/demo:-inset-e-2.5 group-[section]/demo:-inset-bs-3.5 before:size-4 before:flex-none before:bg-current before:[mask:url(lucide-static/icons/expand.svg)_center/contain_no-repeat]" />
        </button>
      </div>
      <dialog
        aria-labelledby={titleId}
        className="m-auto max-h-[92dvh] w-[min(94vw,34rem)] rounded-[20px] bg-background p-[clamp(16px,4vw,28px)] text-foreground outline outline-line backdrop:bg-shade backdrop:backdrop-blur-[7px]"
        closedby="any"
        onClose={() => setOpen(false)}
        ref={dialog}
      >
        <div className="flex items-center justify-between">
          <h2
            className="font-serif text-[1.6rem] leading-[1.12] font-normal tracking-[-0.035em]"
            id={titleId}
          >
            {title}
          </h2>
          <button
            aria-label="Close example"
            className="flex min-h-11 min-w-11 cursor-pointer touch-manipulation items-center justify-center gap-[0.45rem] rounded-[10px] bg-card text-[clamp(0.92rem,3.8vw,1rem)] font-semibold text-foreground-muted shadow-[0_2px_3px_var(--color-shade)] outline outline-line before:size-4.5 before:flex-none before:bg-current before:[mask:url(lucide-static/icons/x.svg)_center/contain_no-repeat] active:translate-y-px enabled:hover:brightness-124 disabled:cursor-default disabled:opacity-45"
            onClick={() => dialog.current?.close()}
            type="button"
          />
        </div>
        {open && children}
      </dialog>
    </>
  );
}
