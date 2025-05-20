import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  Tabs,
  Tab,
} from "@heroui/react";
import { forwardRef, useImperativeHandle, useState } from "react";

import CourseTeams from "../organization/courses/CourseTeams";
import CourseCoaches from "../organization/courses/CourseCoaches";

import { ICourse } from "@/types";

export interface CourseModalRef {
  open: (course: ICourse) => void;
  close: () => void;
}

const CourseModal = forwardRef<CourseModalRef>((_, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [course, setCourse] = useState<ICourse | null>(null);
  const [activeTab, setActiveTab] = useState("coaches");

  CourseModal.displayName = "CourseModal";

  useImperativeHandle(ref, () => ({
    open: (course: ICourse) => {
      setCourse(course);
      setIsOpen(true);
    },
    close: () => {
      setIsOpen(false);
    },
  }));

  if (!course) return null;

  return (
    <Modal isOpen={isOpen} size="5xl" onClose={() => setIsOpen(false)}>
      <ModalContent>
        <ModalHeader>
          <h2 className="text-xl font-bold">{course.name}</h2>
          <button
            className="text-2xl font-bold"
            onClick={() => setIsOpen(false)}
          >
            &times;
          </button>
        </ModalHeader>

        <ModalBody>
          <p>{course.description}</p>
          {/* <Tabs
            selectedKey={activeTab}
            onSelectionChange={(key) => setActiveTab(key as string)}
          >
            <Tab key="coaches" title="Tränare">
              <CourseCoaches />
            </Tab>
            <Tab key="teams" title="Lag">
              <CourseTeams />
            </Tab>
          </Tabs> */}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
});

export default CourseModal;
