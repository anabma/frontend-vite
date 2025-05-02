import { useState } from "react";
// import { LoremIpsum } from "lorem-ipsum";

import useUserStore from "@/store/useUserStore";
import { IOrgCourse } from "@/types";
import { useApi } from "@/services/useApi";
import Section from "@/components/layout/Section";
import CourseCard from "@/components/organization/courses/CourseCard";
import CourseModal from "@/components/organization/courses/CourseModal";

// const lorem = new LoremIpsum();

// const courses: ICourse[] = [
//   {
//     id: "0",
//     learnifierId: "0",
//     name: "Spelarutbildningsplan",
//     description: lorem.generateParagraphs(1),
//     playerCount: 10,
//     trainerCount: 4,
//     image: "/some-image.jpg",
//   },
//   {
//     id: "1",
//     learnifierId: "1",
//     name: "Spelform 3v3",
//     description: lorem.generateParagraphs(1),
//     playerCount: 10,
//     trainerCount: 4,
//     image: "/some-image.jpg",
//   },
//   {
//     id: "2",
//     learnifierId: "2",
//     name: "Spelform 5v5",
//     description: lorem.generateParagraphs(1),
//     playerCount: 10,
//     trainerCount: 4,
//     image: "/some-image.jpg",
//   },
// ];

export default function Courses() {
  const { user } = useUserStore();
  const api = useApi();
  const orgId = user?.organization?.id;

  // State for modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCourse, setActiveCourse] = useState<IOrgCourse | null>(null);

  const {
    data: courseResponse,
    isLoading,
    isError,
    error,
  } = api.orgcourses.useByOrganization(orgId);

  if (!orgId) return <Section>Kunde inte hitta några kurser.</Section>;
  if (isLoading) return <Section>Laddar kurser...</Section>;
  if (isError) return <Section>Fel: {error.message}</Section>;

  const courses = courseResponse?.data || [];

  // Handle opening the modal for a specific course
  const handleManageCourse = (course: IOrgCourse) => {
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
              title={course.course.name}
              description={course.introText}
              // playerCount={course.playerCount}
              // trainerCount={course.trainerCount}
              // imageUrl={course.image}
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
