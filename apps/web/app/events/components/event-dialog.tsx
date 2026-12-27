import type { RefObject } from "react";
import type { FestivalEvent } from "../events-data";
import styles from "./event-dialog.module.css";

export function EventDialog({
  selected,
  dialogRef,
  onDismiss,
}: {
  selected: FestivalEvent | null;
  dialogRef: RefObject<HTMLDialogElement | null>;
  onDismiss: () => void;
}) {
  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      aria-labelledby="event-dialog-title"
    >
      {selected && (
        <div className={styles.dialogContent}>
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current?.close()}
            aria-label="Close event details"
          >
            ×
          </button>
          <p className={styles.dialogLabel}>{selected.label}</p>
          <h2 id="event-dialog-title">{selected.name}</h2>
          <p>{selected.description}</p>
          {selected.link && (
            <a href={selected.link.href} target="_blank" rel="noopener noreferrer">
              {selected.link.label} ↗
            </a>
          )}
        </div>
      )}
    </dialog>
  );
}
