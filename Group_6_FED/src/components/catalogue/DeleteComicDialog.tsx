import { Button, CloseButton, Dialog, Portal } from "@chakra-ui/react";
import type { ComicBook } from "../../types";
import styles from "./DeleteComicDialog.module.css";

interface DeleteComicDialogProps {
  comic: ComicBook | null;
  open: boolean;
  onClose: () => void;
  onConfirm: (comic: ComicBook) => void;
}

export default function DeleteComicDialog({
  comic,
  open,
  onClose,
  onConfirm,
}: DeleteComicDialogProps) {
  const handleConfirm = () => {
    if (!comic) return;
    onConfirm(comic);
    onClose();
  };

  return (
    <Dialog.Root
      role="alertdialog"
      open={open}
      onOpenChange={(e) => {
        if (!e.open) onClose();
      }}
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content className={styles.content}>
            <Dialog.Header>
              <Dialog.Title className={styles.title}>Delete comic</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <p className={styles.text}>
                Are you sure you want to delete <strong>{comic?.title}</strong>?
                This action cannot be undone.
              </p>
            </Dialog.Body>
            <Dialog.Footer className={styles.footer}>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline" className={styles.cancelButton}>
                  Cancel
                </Button>
              </Dialog.ActionTrigger>
              <Button className={styles.dangerButton} onClick={handleConfirm}>
                Delete
              </Button>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" aria-label="Close delete confirmation" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
