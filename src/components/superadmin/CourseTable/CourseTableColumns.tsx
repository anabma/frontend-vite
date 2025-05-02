import { Button } from "@heroui/react";

import { Column } from "@/components/common/DataTable";
import { ICourse } from "@/types/models/course";

export function createCourseTableColumns(
  navigate: (path: string) => void,
): Column<ICourse>[] {
  return [
    { name: "Namn", uid: "name", sortable: true },
    {
      name: "Åtgärder",
      uid: "actions",
      renderCell: (item) => (
        <div className="flex justify-end">
          <Button
            size="sm"
            color="primary"
            variant="light"
            onPress={() => navigate(`/courses/${item.id}`)}
          >
            Hantera
          </Button>
          <Button
            size="sm"
            color="danger"
            variant="light"
            onPress={() => console.log("Delete course", item.id)}
          >
            Ta bort
          </Button>
        </div>
      ),
    },
  ];
}
