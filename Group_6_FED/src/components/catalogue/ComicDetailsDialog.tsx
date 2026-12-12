import { CloseButton, Dialog, Portal } from "@chakra-ui/react";
import type { ComicBook } from "../../types";
import styles from "./ComicDetailsDialog.module.css";

interface ComicDetailsDialogProps {
  comic: ComicBook | null;
  open: boolean;
  onClose: () => void;
}

export default function ComicDetailsDialog({
  comic,
  open,
  onClose,
}: ComicDetailsDialogProps) {
  return (
    <Dialog.Root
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
              <Dialog.Title className={styles.title}>
                {comic?.title}
              </Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              {comic && (
                <dl className={styles.details}>
                  <dt className={styles.label}>Author</dt>
                  <dd className={styles.value}>{comic.author}</dd>

                  <dt className={styles.label}>Publisher</dt>
                  <dd className={styles.value}>{comic.publisher}</dd>

                  <dt className={styles.label}>Publication year</dt>
                  <dd className={styles.value}>{comic.publicationYear}</dd>

                  <dt className={styles.label}>Condition</dt>
                  <dd className={styles.value}>{comic.condition}</dd>

                  <dt className={styles.label}>Price</dt>
                  <dd className={styles.value}>€{comic.price.toFixed(2)}</dd>

                  <dt className={styles.label}>Category</dt>
                  <dd className={styles.value}>{comic.category}</dd>

                  <dt className={styles.label}>Stock</dt>
                  <dd className={styles.value}>{comic.stock}</dd>
                </dl>
              )}
            </Dialog.Body>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
