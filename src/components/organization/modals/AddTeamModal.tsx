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
import { IUser, ITeam } from "@/types";

export default function AddTeamModal({
  user,
  onSuccess,
}: {
  user: IUser;
  onSuccess?: () => void;
}) {
  const api = useApi();
  const { refreshUser } = useUserStore();
  const orgId = user?.organizationId;

  const [selectedTeam, setSelectedTeam] = useState<ITeam | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    data: teamsResponse,
    isLoading: isLoadingTeams,
    refetch: refetchInvites,
  } = api.teams.useByOrganization(orgId);

  const allTeams = teamsResponse?.data || [];
  const userTeamIds = new Set((user.teams || []).map((team) => team.id));
  const availableTeams = allTeams.filter((team) => !userTeamIds.has(team.id));

  const { mutate: addCoach } = api.teams.useAddCoach();

  // Format team options for the Autocomplete
  const teamOptions = useMemo(() => {
    return availableTeams.map((team) => ({
      value: team.id,
      label: `${team.gender} ${team.year}`,
      team: team,
    }));
  }, [availableTeams]);

  // Handle team selection
  const handleSelectionChange = (selectedKey: React.Key | null) => {
    if (!selectedKey) {
      setSelectedTeam(null);

      return;
    }

    const team =
      availableTeams.find((t) => t.id === selectedKey.toString()) || null;

    setSelectedTeam(team);
  };

  const handleAddTeam = () => {
    if (!selectedTeam || !user) return;

    setIsSubmitting(true);

    addCoach(
      {
        teamId: selectedTeam.id,
        userId: user.id,
      },
      {
        onSuccess: () => {
          addToast({
            title: "Lag tillagt",
            description: `${user.firstName} har lagts till i ${selectedTeam.gender} ${selectedTeam.year}`,
            timeout: 5000,
            icon: "mingcute:check-circle-fill",
          });
          setSelectedTeam(null);
          setIsSubmitting(false);
          refreshUser();

          if (onSuccess) onSuccess();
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

  if (availableTeams.length === 0) {
    return (
      <Card>
        <CardBody>
          <p className="text-center text-gray-500">
            {isLoadingTeams
              ? "Laddar lag..."
              : "Inga tillgängliga lag att lägga till"}
          </p>
        </CardBody>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Autocomplete
        label="Välj lag"
        placeholder="Sök efter lag..."
        items={teamOptions}
        isDisabled={isLoadingTeams || isSubmitting}
        defaultSelectedKey={selectedTeam?.id}
        onSelectionChange={handleSelectionChange}
      >
        {(item) => (
          <AutocompleteItem key={item.value}>{item.label}</AutocompleteItem>
        )}
      </Autocomplete>

      <Button
        color="primary"
        className="w-full"
        isDisabled={!selectedTeam || isSubmitting}
        isLoading={isSubmitting}
        onPress={handleAddTeam}
      >
        Lägg till lag
      </Button>
    </div>
  );
}
