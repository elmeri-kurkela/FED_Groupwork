import { CloseButton, Dialog, Portal, Text } from "@chakra-ui/react";
import type { ComicBook } from "../../types";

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
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>{comic?.title}</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              {comic && (
                <>
                  <Text>Publisher: {comic.publisher}</Text>
                  <Text>Publication year: {comic.publicationYear}</Text>
                  <Text>Condition: {comic.condition}</Text>
                  <Text>Price: €{comic.price.toFixed(2)}</Text>
                  <Text>Category: {comic.category}</Text>
                </>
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
