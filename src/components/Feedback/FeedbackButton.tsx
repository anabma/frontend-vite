import { useState, useRef } from "react";
import { Button } from "@heroui/react";
import { MdFeedback } from "react-icons/md";

import FeedbackFormModal from "@/components/Feedback/FeedbackFormModal";
import { GeneralModalRef } from "@/components/common/Modal";

export default function FeedBackButton() {
  const [submitted, setSubmitted] = useState(false);
  const modalRef = useRef<GeneralModalRef>(null);

  const openModal = () => {
    setSubmitted(false);
    modalRef.current?.open();
  };

  return (
    <>
      <FeedbackFormModal
        modalRef={modalRef}
        submitted={submitted}
        setSubmitted={setSubmitted}
      />
      <Button
        isIconOnly
        className="fixed bottom-6 right-6 bg-branding3 w-16 h-16 z-10"
        radius="full"
        onPress={openModal}
      >
        <MdFeedback size={32} color="white" />
      </Button>
    </>
  );
}
