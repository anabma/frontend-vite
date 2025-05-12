import { Button } from "@heroui/react";

import { Column } from "@/components/common/DataTable";
import { ICourse } from "@/types/models/course";
import { GeneralModalRef } from "@/components/common/Modal";

export function createCourseTableColumns(
  navigate: (path: string) => void,
  modalRef: React.RefObject<GeneralModalRef>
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
            onPress={() => modalRef.current?.open(item)}
          >
            Redigera
          </Button>
        </div>
      ),
    },
  ];
}
