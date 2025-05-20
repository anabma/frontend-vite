import { useNavigate } from "react-router-dom";
import { Button } from "@heroui/react";
import { GeneralModalRef } from "@/components/common/Modal";
import { ICourse } from "@/types/models/course";
import logo from "@/assets/logo_02.svg";

import { Column } from "@/components/common/DataTable";

export function createCourseTableColumns(
  navigate: ReturnType<typeof useNavigate>,
  modalRef: React.RefObject<GeneralModalRef>
): Column<ICourse>[] {
  return [
    { name: "Namn", uid: "name", sortable: true },
    {
      name: "Tränare",
      uid: "trainerCount",
      sortable: true,
      renderCell: (item) => (
        <div className="flex items-center gap-2">
          <span>{item.trainerCount || 0}</span>
          <img src={logo} alt="Trainer" className="w-4 h-4" />
        </div>
      ),
    },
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
