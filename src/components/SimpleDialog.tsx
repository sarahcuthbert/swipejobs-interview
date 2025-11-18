import { Button, CloseButton, Dialog, Portal, Text } from "@chakra-ui/react";

type SimpleDialogProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  dialogTitle: string;
  dialogMessage: string;
  onConfirm: () => void;
};
const SimpleDialog = ({
  isOpen,
  setIsOpen,
  dialogTitle,
  dialogMessage,
  onConfirm,
}: SimpleDialogProps) => {
  return (
    <Dialog.Root lazyMount open={isOpen} onOpenChange={(e) => setIsOpen(e.open)}>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>{dialogTitle}</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Text>{dialogMessage}</Text>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline">Stay Here</Button>
              </Dialog.ActionTrigger>
              <Button
                onClick={() => {
                  onConfirm();
                  setIsOpen(false);
                }}
              >
                View Next Job
              </Button>
            </Dialog.Footer>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};

export default SimpleDialog;
