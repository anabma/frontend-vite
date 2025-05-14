import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/react";
import { forwardRef, useImperativeHandle, useState } from "react";

export interface GeneralModalRef {
  open: (data?: unknown) => void;
  close: () => void;
  getData: () => unknown;
}

interface GeneralModalProps {
  title?: string | ((data: unknown) => string);
  footer?: React.ReactNode;
  children?: (data: unknown) => React.ReactNode;
}

const GeneralModal = forwardRef<GeneralModalRef, GeneralModalProps>(
  ({ title, footer, children }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [data, setData] = useState<unknown>(null);

    useImperativeHandle(ref, () => ({
      open: (newData) => {
        setData(newData);
        setIsOpen(true);
      },
      close: () => setIsOpen(false),
      getData: () => data,
    }));

    const modalTitle = typeof title === "function" ? title(data) : title;

    return (
      <Modal
        isOpen={isOpen}
        size="5xl"
        onClose={() => setIsOpen(false)}
        aria-label={modalTitle || "Modal"}
      >
        <ModalContent>
          <ModalHeader>{modalTitle}</ModalHeader>
          <ModalBody>
            {typeof children === "function" ? children(data) : children}
          </ModalBody>
          {footer && <ModalFooter>{footer}</ModalFooter>}
        </ModalContent>
      </Modal>
    );
  }
);

GeneralModal.displayName = "GeneralModal";

export default GeneralModal;
