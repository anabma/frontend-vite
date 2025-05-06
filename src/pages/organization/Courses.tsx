import { useRef, useState } from "react";
import { Tab, Tabs } from "@heroui/react";

import useUserStore from "@/store/useUserStore";
import { ICourse, IOrgCourse } from "@/types";
import { useApi } from "@/services/useApi";
import Section from "@/components/layout/Section";
import CourseCard from "@/components/organization/courses/CourseCard";
import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import CourseCoaches from "@/components/organization/courses/CourseCoaches";
import CourseTeams from "@/components/organization/courses/CourseTeams";

function CourseTabs({ course }: { course: IOrgCourse }) {
  return (
    <>
      <p>{course.introText}</p>
      <Tabs>
        <Tab key="coaches" title="Tränare">
          <CourseCoaches />
        </Tab>
        <Tab key="teams" title="Lag">
          <CourseTeams />
        </Tab>
      </Tabs>
    </>
  );
}

export default function Courses() {
  const modalRef = useRef<GeneralModalRef>(null);

  const { user } = useUserStore();
  const api = useApi();
  const orgId = user?.organization?.id;

  const handleOpenCourse = (course: IOrgCourse) => {
    console.log("course:", course);

    modalRef.current?.open(course);
  };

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

  return (
    <>
      <Section className="bg-green-700">
        <h1 className="text-white">Kurser</h1>

        <div className="flex flex-col gap-8">
          {courses.map((course: IOrgCourse) => (
            <CourseCard
              key={`course-${course.id}`}
              title={course.course.name}
              description={course.introText}
              // playerCount={course.playerCount}
              // trainerCount={course.trainerCount}
              // imageUrl={course.image}
              onManage={() => handleOpenCourse(course)}
            />
          ))}
        </div>
      </Section>
      <GeneralModal ref={modalRef} title="Hantera kurs">
        {(data) => <CourseTabs course={data as IOrgCourse} />}
      </GeneralModal>
    </>
  );
}
