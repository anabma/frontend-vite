import { useState } from "react";
import { Button, Modal, Tabs, Tab, Input } from "@heroui/react";
import { LoremIpsum } from "lorem-ipsum";

import { ICourse } from "@/types";
import Section from "@/components/layout/Section";
import CourseCard from "@/components/organization/courses/CourseCard";
import CourseModal from "@/components/organization/courses/CourseModal";

const lorem = new LoremIpsum();

const courses: ICourse[] = [
  {
    id: "0",
    learnifierId: "0",
    name: "Spelarutbildningsplan",
    description: lorem.generateParagraphs(1),
    playerCount: 10,
    trainerCount: 4,
    image: "/some-image.jpg",
  },
  {
    id: "1",
    learnifierId: "1",
    name: "Spelform 3v3",
    description: lorem.generateParagraphs(1),
    playerCount: 10,
    trainerCount: 4,
    image: "/some-image.jpg",
  },
  {
    id: "2",
    learnifierId: "2",
    name: "Spelform 5v5",
    description: lorem.generateParagraphs(1),
    playerCount: 10,
    trainerCount: 4,
    image: "/some-image.jpg",
  },
];

export default function Courses() {
  // State for modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCourse, setActiveCourse] = useState<ICourse | null>(null);

  // Handle opening the modal for a specific course
  const handleManageCourse = (course: ICourse) => {
    setActiveCourse(course);
    setIsModalOpen(true);
  };

  // Handle closing the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Section className="bg-green-700">
        <h1 className="text-white">Kurser</h1>

        <div className="flex flex-col gap-8">
          {courses.map((course) => (
            <CourseCard
              key={`course-${course.id}`}
              title={course.name}
              description={course.description}
              playerCount={course.playerCount}
              trainerCount={course.trainerCount}
              imageUrl={course.image}
              onManage={() => handleManageCourse(course)}
            />
          ))}
        </div>
      </Section>
      <CourseModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        course={activeCourse}
      />
    </>
  );
}
