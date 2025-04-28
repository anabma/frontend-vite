import useUserStore from "@/store/useUserStore";
import CourseCard from "../CourseCard";
import { useEffect, useState } from "react";
import { ICourse } from "@/types";

export default function MyCourses() {
    const { user } = useUserStore();
    const [userCourses, setUserCourses] = useState<ICourse[] | []>([]);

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
                const filteredCourses = data.filter((course: ICourse) => user!.OrgCourse?.some(orgCourse => orgCourse.courseId === course.id))
                setUserCourses(filteredCourses)
            }
        } catch (error) {
            console.error("Error: ", error);
        }
    };
    return (
        <div className="w-screen px-8 bg-green-700 p-5 flex flex-col items-center">
            <div className="w-full max-w-[805px] flex flex-col">
                <p className="text-5xl font-semibold text-white mb-3 mr-auto">{user ? "Mina kurser" : "Inga kurser att visa"}</p>
                <div className="flex flex-col gap-4  max-w-[805px] m-auto">
                    {user && userCourses.length > 0 ? userCourses.map((course: ICourse) =>
                        (<CourseCard key={course.name} Progress="Påbörjad" CourseName={course.name} CourseDescription={course.description} CourseLink={course.learnifierId} />)) : <p>hej</p>}
                </div>
            </div>
        </div>
    )
}