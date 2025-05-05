import useUserStore from "@/store/useUserStore";
import CourseCard from "../CourseCard";
import { useEffect, useState } from "react";
import { ICourse } from "@/types";
import CreateOrgCourse from "@/components/testing/CreateOrgCourse";

export default function MyCourses() {
    const { user } = useUserStore();
    const [userCourses, setUserCourses] = useState<ICourse[] | []>([]);
    const myCoursesPClassNames = "text-5xl font-semibold text-white mb-3"
    const userIsTrueAndHasCourses = user && userCourses.length > 0;
    
    useEffect(() => {
        fetchUserCourses()
    }, []);
    const fetchUserCourses = async () => {
        try {
            const response = await fetch(
                `http://localhost:3000/courses`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                },
            );
            if (response.ok) {
                const { data } = await response.json();
                const filteredCourses = data.filter((course: ICourse) => user!.orgCourse?.some(orgCourse => orgCourse.courseId === course.id))
                setUserCourses(filteredCourses)
            }
        } catch (error) {
            console.error("Error: ", error);
        }
    };
    return (
        <div className="w-screen px-8 bg-green-700 p-5 flex flex-col items-center">
            <div className="max-w-[805px] flex flex-col">
                <p className={userIsTrueAndHasCourses ? myCoursesPClassNames : myCoursesPClassNames + " m-auto"}>Mina kurser</p>
                <div className="flex flex-col gap-4  max-w-[805px] m-auto">
                    {userIsTrueAndHasCourses ? userCourses.map((course: ICourse) =>
                        (<CourseCard key={course.name} Progress="Påbörjad" CourseName={course.name} CourseDescription={course.description} CourseLink={course.learnifierId} />))
                        : <p className="text-white text-2xl">Du har för tillfället inga kurser tillgängliga. <br />Vänligen kontakta din föreningsadministratör.</p>}
                </div>
            </div>
            <CreateOrgCourse />
        </div>
    )
}