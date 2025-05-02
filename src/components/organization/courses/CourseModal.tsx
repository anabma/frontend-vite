import { useState } from "react";
import {
  // Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  // ModalFooter,
  Tabs,
  Tab,
  // Input,
} from "@heroui/react";

import CourseTeams from "./CourseTeams";
import CourseCoaches from "./CourseCoaches";

import { IOrgCourse } from "@/types";

interface CourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: IOrgCourse | null;
}

export default function CourseModal({
  isOpen,
  onClose,
  course,
}: CourseModalProps) {
  const [activeTab, setActiveTab] = useState("coaches");

  if (!course) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="5xl">
      <ModalContent>
        <ModalHeader>
          <h2 className="text-xl font-bold">{course.course.name}</h2>
          <button onClick={onClose} className="text-2xl font-bold">&times;</button>
        </ModalHeader>

        <ModalBody>
          <p>{course.introText}</p>

          <Tabs
            selectedKey={activeTab}
            onSelectionChange={(key) => setActiveTab(key as string)}
          >
            <Tab key="coaches" title="Tränare">
              <CourseCoaches />
            </Tab>
            <Tab key="teams" title="Lag">
              <CourseTeams />
            </Tab>
          </Tabs>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
