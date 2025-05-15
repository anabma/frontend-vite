import { useEffect, useState } from "react";

import CourseCard from "../CourseCard";

import useUserStore from "@/store/useUserStore";
import { ICourse } from "@/types";
import CreateOrgCourse from "@/components/testing/CreateOrgCourse";
import { useApi } from "@/services/useApi";

export default function MyCourses() {
  const { user } = useUserStore();
  const [userCourses, setUserCourses] = useState<ICourse[] | []>([]);
  const myCoursesPClassNames = "text-white mb-3";
  const userIsTrueAndHasCourses = user && userCourses.length > 0;
  const api = useApi();
  const { data } = api.users.useById(user!.id);
  useEffect(() => {
    if (data?.data.courses) {
      setUserCourses(data?.data.courses)
    }
  })

  return (
    <div className="w-full flex flex-col items-center">
      <div className="max-w-[805px] flex flex-col">
        <h2
          className={
            userIsTrueAndHasCourses
              ? myCoursesPClassNames
              : myCoursesPClassNames + " m-auto"
          }
        >
          Mina kurser
        </h2>
        <div className="flex flex-col gap-4  max-w-[805px] m-auto">
          {userIsTrueAndHasCourses ? (
            userCourses.map((course: ICourse) => (
              <CourseCard
                key={course.name}
                Progress="Påbörjad"
                CourseName={course.name}
                CourseDescription={course.description}
                CourseLink={course.learnifierId}
              />
            ))
          ) : (
            <p className="text-white text-2xl">
              Du har för tillfället inga kurser tillgängliga. <br />
              Vänligen kontakta din föreningsadministratör.
            </p>
          )}
        </div>
      </div>
      {/* <CreateOrgCourse /> */}
    </div>
  );
}
