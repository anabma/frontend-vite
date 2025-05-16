// export default function CourseTeams() {
//   return <h2>Tränare</h2>;
// }

import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import DataTable from "@/components/common/DataTable/DataTable";
import { coachColumns } from "./index";

export default function CourseCoaches() {
  const api = useApi();
  const { user } = useUserStore();

  const { data: usersResponse, isLoading } = api.users.useFilterUsers({
    organizationId: user?.organizationId,
    role: "USER",
  });

  const coaches = usersResponse?.data || [];

  return (
    <DataTable
      items={coaches}
      columns={coachColumns}
      getRowKey={(coach) => coach.id}
      isLoading={isLoading}
      title="Tränare"
      searchPlaceholder="Sök efter tränare"
      noDataContent="Inga tränare hittades"
      loadingContent="Laddar tränare..."
      initialSortDescriptor={{ column: "name", direction: "ascending" }}
    />
  );
}
