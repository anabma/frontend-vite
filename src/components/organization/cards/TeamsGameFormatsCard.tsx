import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";
import StatsCard from "@/components/common/StatsCard";

export default function TeamsCard() {
  const api = useApi();
  const { user } = useUserStore();
  const orgId = user?.organizationId;

  // Get teams
  const { data: teamsResponse } = api.teams.useByOrganization({ organizationId: orgId });

  // TODO: Implement this?
  // https://mui.com/x/react-charts/pie/
  return (
    <>
      <StatsCard>
        <div className="text-xl font-bold">Spelform</div>
      </StatsCard>
    </>
  );
}
