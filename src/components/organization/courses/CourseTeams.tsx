import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import DataTable from "@/components/common/DataTable/DataTable";
import { teamColumns } from "./index";
import { useMemo } from "react";

export default function CourseTeams() {
  const api = useApi();
  const { user } = useUserStore();

  // Get teams using the USI API
  const { data: teamsResponse, isLoading: isLoadingTeams } =
    api.teams.useByOrganization(user?.organizationId);

  const teams = teamsResponse?.data || [];

  // Get all coaches for the organization
  const { data: coachesResponse, isLoading: isLoadingCoaches } =
    api.users.useFilterUsers({
      organizationId: user?.organizationId,
      role: "USER",
    });

  const coaches = coachesResponse?.data || [];
  const isLoading = isLoadingTeams || isLoadingCoaches;

  // Add coaches to teams data
  const teamsWithCoaches = useMemo(
    () =>
      teams.map((team) => ({
        ...team,
        coaches: coaches.filter((coach) =>
          coach.teams?.some((t) => t.id === team.id)
        ),
      })),
    [teams, coaches]
  );

  return (
    <DataTable
      items={teamsWithCoaches}
      columns={teamColumns}
      getRowKey={(team) => team.id}
      isLoading={isLoading}
      title="Lag"
      searchPlaceholder="Sök efter lag"
      noDataContent="Inga lag hittades"
      loadingContent="Laddar lag..."
      initialSortDescriptor={{ column: "name", direction: "ascending" }}
    />
  );
}
