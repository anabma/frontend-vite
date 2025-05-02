import { useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";

import { createCourseTableColumns } from "./CourseTableColumns";

import { createTable } from "@/components/common/DataTable/TableFactory";
import { ICourse } from "@/types/models/course";

function useCoursesColumns() {
  const navigate = useNavigate();

  return () => createCourseTableColumns(navigate);
}

export default function CourseTable({ courses }: { courses: ICourse[] }) {
  const navigate = useNavigate();
  const getColumns = useCoursesColumns();

  const Table = createTable<ICourse>({
    entityName: "Kurs",
    entityNamePlural: "Kurser",
    getColumns,
    searchFields: ["name"],
    defaultSortField: "name",
    initialSortDirection: "ascending",
    textOptions: {
      title: "Kurser",
      searchPlaceholder: "Sök kurser...",
      noDataContent: "Inga kurser hittades",
      loadingContent: "Laddar kurser...",
    },
    actionButtons: (
      <Button
        color="primary"
        variant="solid"
        onPress={() => navigate("/courses/new")}
      >
        + Lägg till kurs
      </Button>
    ),
    queryKey: ["courses"],
  });

  return <Table items={courses} />;
}
