import { Button } from "@heroui/react";
import useUserStore from "@/store/useUserStore";
import { useEffect, useState } from "react";
import { ICourse } from "@/types";


export default function CreateOrgCourse() {
    const [courses, setCourses] = useState<[] | ICourse[]>([]);
    const { user } = useUserStore();
    const randomIndex = Math.floor(Math.random() * courses.length);
    const selectedItem = courses[randomIndex];

    useEffect(() => {
        fetchCourses()
    }, []);

    const fetchCourses = async () => {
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
                const courseIds = data.map((course: ICourse) => course.id)
                setCourses(courseIds);
            }
        } catch (error) {
            console.error("Error: ", error);
        }
    }
    const addCourse = async (): Promise<void> => {
        try {
            const response = await fetch("http://localhost:3000/orgcourses", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    courseId: selectedItem,
                    organizationId: user?.organizationId,
                    introText: "Hello introtext Lorem"
                }),
            });
            if (response.ok) {
                const { data } = await response.json();
                const createdCourseId = data.id;
                await assignUserToCourses(createdCourseId);
                setCourses(prev => prev.filter((_, idx) => idx !== randomIndex));
            }
        } catch (error) {
            console.error("Error: ", error);
        }
    }
    const assignUserToCourses = async (newCourseId: string) => {
        try {
            const response = await fetch(`http://localhost:3000/orgcourses/${newCourseId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({
                    introText: "loremlorem",
                    assignedUserIds: [user!.id]
                }),
            });
            if (response.ok) {
                const { data } = await response.json();
            }
        } catch (error) {
            console.error("Error: ", error);
        }
    }


    return (
        <>
            <p className="text-white">Skapa en OrgCourse med en random kurs och lägg till den på inloggad user<br />logga ut och in igen för att se korten</p>
            <Button onPress={() => {
                addCourse();
                console.log(courses)
            }}>
                Add
            </Button>
        </>
    )
}