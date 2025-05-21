import { useNavigate } from "react-router-dom";
import { Button, Tooltip } from "@heroui/react";
import { Icon } from "@iconify/react";
import { GeneralModalRef } from "@/components/common/Modal";
import { ICourse } from "@/types/models/course";
import { useApi } from "@/services/useApi";
import logo from "@/assets/logo_02.svg";

import { Column } from "@/components/common/DataTable";

function AssignedUsersCell({ courseId }: { courseId: string }) {
  const api = useApi();
  const { data: usersData } = api.courses.useCourseUsers({ courseId });
  return (
    <div className="flex items-center gap-2">
      <img src={logo} alt="Trainer" className="w-4 h-4" />
      <span>{usersData?.data?.length || 0}</span>
    </div>
  );
}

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
      renderCell: (item) => <AssignedUsersCell courseId={item.id} />,
    },
    {
      name: "Åtgärder",
      uid: "actions",
      renderCell: (item) => (
        <div className="flex justify-end">
          <Tooltip content="Redigera kurs">
            <Button
              isIconOnly
              size="sm"
              color="warning"
              variant="light"
              onPress={() => modalRef.current?.open(item)}
            >
              <Icon icon="uil:edit" className="text-2xl text-rose-700" />
            </Button>
          </Tooltip>
        </div>
      ),
    },
  ];
}
