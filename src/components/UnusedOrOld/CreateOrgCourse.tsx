import { Button } from "@heroui/react";
import useUserStore from "@/store/useUserStore";
import { useEffect, useState } from "react";
import { ICourse } from "@/types";


export default function CreateOrgCourse() {
    const [courses, setCourses] = useState<[] | string[]>([]);
    const { user } = useUserStore();
    const randomIndex = Math.floor(Math.random() * courses.length);
    const selectedItem = courses[randomIndex];

    useEffect(() => {
        fetchCourses()
    }, []);

    const fetchCourses = async () => {
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/orgcourses/courses/${user?.organization?.id}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                },
            );
            if (response.ok) {
                const { data } = await response.json();
                
                const courseIds = data.map((course: ICourse) => course.id);
                console.log("fetchade kurser som org har tillgång till", courseIds)
                setCourses(courseIds)
            }
        } catch (error) {
            console.error("Error: ", error);
        }
    }
    const assignUserToCourses = async (CourseId: string) => {
        setCourses(courses.filter(course => course !== CourseId))
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/orgcourses/course/${CourseId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    user
                }),
            });

            const { data } = await response.json();

            if (response.ok) {
                console.log(data)
            } else {
                console.log(data)
            }
        } catch (error) {
            console.error("Error: ", error);
        }
    }


    return (
        <>
            <p className="text-white">Lägger till en random kurs i den inloggade användarens OrgCourse array.<br />logga ut och in igen för att se korten</p>
            <Button onPress={() => {
                (courses.length > 0 ? assignUserToCourses(selectedItem) : console.log("Användaren har redan tillgång till alla kurser!"))
            }}>
                Add
            </Button>
        </>
    )
}