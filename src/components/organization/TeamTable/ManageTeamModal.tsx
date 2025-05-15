import { useState } from "react";
import { Button, Select, SelectItem, Spinner } from "@heroui/react";
import { Icon } from "@iconify/react";
import { addToast } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";

import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { useApi } from "@/services/useApi";
import { ITeam } from "@/types/models/team";
import logo from "@/assets/logo_02.svg";

interface ManageTeamModalProps {
  modalRef: React.RefObject<GeneralModalRef>;
  team: ITeam | null;
}

export default function ManageTeamModal({
  modalRef,
  team,
}: ManageTeamModalProps) {
  const api = useApi();
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);
  const [loadingCoachId, setLoadingCoachId] = useState<string | null>(null);

  // Fetch available coaches (users who aren't already coaches for this team)
  const { data: usersData } = api.users.useList();
  const availableCoaches =
    usersData?.data?.filter(
      (user) => !team?.coaches?.some((coach) => coach.id === user.id)
    ) || [];

  // Mutations
  const { mutate: addCoach } = api.teams.useAddCoach();
  const { mutate: removeCoach } = api.teams.useRemoveCoach();

  const handleAddCoach = (coachId: string) => {
    if (!team) return;

    setIsLoading(true);
    setLoadingCoachId(coachId);
    addCoach(
      {
        teamId: team.id,
        userId: coachId,
      },
      {
        onSuccess: () => {
          addToast({
            title: "Tränare tillagd",
            description: "Tränaren har lagts till i laget",
            icon: "mingcute:check-circle-fill",
          });
          setIsLoading(false);
          setLoadingCoachId(null);
          // Invalidate teams query to refresh the data
          queryClient.invalidateQueries({ queryKey: ["teams"] });
          // Close the modal
          modalRef.current?.close();
        },
        onError: (error) => {
          console.error("Error adding coach:", error);
          addToast({
            title: "Fel",
            description: "Kunde inte lägga till tränaren",
            icon: "mingcute:close-circle-fill",
          });
          setIsLoading(false);
          setLoadingCoachId(null);
        },
      }
    );
  };

  const handleRemoveCoach = (coachId: string) => {
    if (!team) return;

    setIsLoading(true);
    setLoadingCoachId(coachId);
    removeCoach(
      {
        teamId: team.id,
        userId: coachId,
      },
      {
        onSuccess: () => {
          addToast({
            title: "Tränare borttagen",
            description: "Tränaren har tagits bort från laget",
            icon: "mingcute:check-circle-fill",
          });
          setIsLoading(false);
          setLoadingCoachId(null);
          // Invalidate teams query to refresh the data
          queryClient.invalidateQueries({ queryKey: ["teams"] });
          // Close the modal
          modalRef.current?.close();
        },
        onError: (error) => {
          console.error("Error removing coach:", error);
          addToast({
            title: "Fel",
            description: "Kunde inte ta bort tränaren",
            icon: "mingcute:close-circle-fill",
          });
          setIsLoading(false);
          setLoadingCoachId(null);
        },
      }
    );
  };

  if (!team) return null;

  return (
    <GeneralModal
      ref={modalRef}
      title={(data: unknown) => (
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-8 h-8" />
          <span>
            Hantera lag: {(data as ITeam)?.gender} {(data as ITeam)?.year}
          </span>
        </div>
      )}
      aria-label={(data: unknown) =>
        `Hantera lag: ${(data as ITeam)?.gender} ${(data as ITeam)?.year}`
      }
    >
      {(data: unknown) => {
        const teamData = data as ITeam;
        if (!teamData) return null;

        return (
          <div className="space-y-6">
            {/* Current Coaches Section */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Nuvarande tränare</h3>
              {teamData.coaches && teamData.coaches.length > 0 ? (
                <div className="space-y-2">
                  {teamData.coaches.map((coach) => (
                    <div
                      key={coach.id}
                      className="flex items-center justify-between p-2 bg-default-50 rounded-lg"
                    >
                      <div className="flex items-center gap-2">
                        <img
                          src={coach.profileImage}
                          alt={coach.firstName}
                          className="w-8 h-8 rounded-full"
                        />
                        <span>
                          {coach.firstName} {coach.lastName}
                        </span>
                      </div>
                      <Button
                        isIconOnly
                        size="sm"
                        variant="light"
                        color="danger"
                        onPress={() => handleRemoveCoach(coach.id)}
                        isDisabled={isLoading}
                      >
                        {loadingCoachId === coach.id ? (
                          <Spinner size="sm" />
                        ) : (
                          <Icon icon="mingcute:close-line" />
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-default-500">Inga tränare tilldelade</p>
              )}
            </div>

            {/* Add Coach Section */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Lägg till tränare</h3>
              <Select
                placeholder="Välj tränare att lägga till"
                onSelectionChange={(keys) => {
                  const selectedCoachId = Array.from(keys)[0] as string;
                  if (selectedCoachId) {
                    handleAddCoach(selectedCoachId);
                  }
                }}
                isDisabled={isLoading || availableCoaches.length === 0}
              >
                {availableCoaches.map((coach) => (
                  <SelectItem key={coach.id}>
                    <div className="flex items-center gap-2">
                      {loadingCoachId === coach.id && <Spinner size="sm" />}
                      {coach.firstName} {coach.lastName}
                    </div>
                  </SelectItem>
                ))}
              </Select>
            </div>
          </div>
        );
      }}
    </GeneralModal>
  );
}
