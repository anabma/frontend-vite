import { useEffect, useState } from "react";

import CourseCard from "../CourseCard";

import useUserStore from "@/store/useUserStore";
import { ICourse, IUser } from "@/types";
import { useApi } from "@/services/useApi";
import apiClient from "@/services/api/client";

export default function MyCourses() {
  const { user } = useUserStore();
  const myCoursesPClassNames = "text-white mb-3";
  const api = useApi();
  const { data, isLoading } = api.users.useById(user!.id);
  const [courseData, setCourseData] = useState<ICourse[] | undefined>([]);

  useEffect(() => {
    const getCourseData = async () => {
      try {
        const response = await apiClient<{ data: IUser }>(`me`);

        if (response && response.data) {
          setCourseData(response.data.courses);
        }
      } catch {}
    };

    getCourseData();
  }, []);

  return (
    <div className="w-full flex flex-col items-center">
      <div className="max-w-[805px] flex flex-col">
        <h2 className={myCoursesPClassNames + " m-auto"}>Mina kurser</h2>
        <div className="flex flex-col gap-4  max-w-[805px] m-auto">
          {isLoading ? (
            isLoading
          ) : courseData!.length > 0 ? (
            courseData!.map((course: ICourse) => (
              <CourseCard
                key={course.name}
                Progress="Påbörjad"
                CourseName={course.name}
                CourseDescription={course.description}
                CourseLink={course.loginLink}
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
    </div>
  );
}
