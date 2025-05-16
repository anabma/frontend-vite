import { useState, useMemo } from "react";
import {
  Autocomplete,
  AutocompleteItem,
  Card,
  CardBody,
  Button,
  addToast,
} from "@heroui/react";

import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import { IUser, ITeam, ICourse } from "@/types";

export default function AddCourseModal({ user }: { user: IUser }) {
  const api = useApi();
  const orgId = user?.organizationId;

  const [selectedCourse, setSelectedCourse] = useState<ICourse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    data: coursesResponse,
    isLoading: isLoadingCourses,
    refetch: refetchCourses,
  } = api.courses.useList();

  const allCourses = coursesResponse?.data || [];
  const userCoursesIds = new Set((user.courses || []).map((course) => course.id));
  const availableCourses = allCourses.filter((course) => !userCoursesIds.has(course.id));

  const { mutate: addCoach } = api.teams.useAddCoach();

  // Format team options for the Autocomplete
  const courseOptions = useMemo(() => {
    return availableCourses.map((course) => ({
      value: course.id,
      label: course.name,
      course: course,
    }));
  }, [availableCourses]);

  // Handle team selection
  const handleSelectionChange = (selectedKey: React.Key | null) => {
    if (!selectedKey) {
      setSelectedCourse(null);

      return;
    }

    const course =
      availableCourses.find((c) => c.id === selectedKey.toString()) || null;

    setSelectedCourse(course);
  };

  const handleAddCourse = () => {
    if (!selectedCourse || !user) return;

    setIsSubmitting(true);

    addCoach(
      {
        Id: selectedCourses.id,
        userId: user.id,
      },
      {
        onSuccess: () => {
          addToast({
            title: "Lag tillagt",
            description: `${user.firstName} har lagts till i ${selectedCourse.name}`,
            timeout: 5000,
            icon: "mingcute:check-circle-fill",
          });
          setSelectedCourse(null);
          setIsSubmitting(false);
        },
        onError: (error: unknown) => {
          addToast({
            title: "Fel vid tillägg",
            description:
              error instanceof Error ? error.message : "Något gick fel",
            timeout: 5000,
            color: "danger",
          });
          setIsSubmitting(false);
        },
      }
    );
  };

  if (availableCourses.length === 0) {
    return (
      <Card>
        <CardBody>
          <p className="text-center text-gray-500">
            {isLoadingCourses
              ? "Laddar kurser..."
              : "Inga tillgängliga kurser att lägga till"}
          </p>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Autocomplete
        label="Välj kurser"
        placeholder="Sök efter kurser..."
        items={courseOptions}
        isDisabled={isLoadingCourses || isSubmitting}
        defaultSelectedKey={selectedCourse?.id}
        onSelectionChange={handleSelectionChange}
      >
        {(item) => (
          <AutocompleteItem key={item.value}>{item.label}</AutocompleteItem>
        )}
      </Autocomplete>

      <Button
        color="primary"
        className="w-full"
        isDisabled={!selectedCourse || isSubmitting}
        isLoading={isSubmitting}
        onPress={handleAddCourse}
      >
        Lägg till kurs
      </Button>
    </div>
  );
}
