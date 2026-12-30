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
      <div className="preview">
        {preview}
        <button
          aria-haspopup="dialog"
          aria-label={`Open ${title}`}
          className="expand"
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
          type="button"
        />
      </div>
      <dialog
        aria-labelledby={titleId}
        closedby="any"
        onClose={() => setOpen(false)}
        ref={dialog}
      >
        <div className="dialog-head">
          <h2 id={titleId}>{title}</h2>
          <button
            aria-label="Close example"
            className="close"
            onClick={() => dialog.current?.close()}
            type="button"
          />
        </div>
        {open && children}
      </dialog>
    </>
  );
}
