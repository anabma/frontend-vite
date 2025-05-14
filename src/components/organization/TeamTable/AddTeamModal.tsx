import { useState } from "react";
import { Button, Select, SelectItem, Checkbox } from "@heroui/react";
import { addToast } from "@heroui/react";

import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { useApi } from "@/services/useApi";
import useUserStore from "@/store/useUserStore";
import { IUser } from "@/types/models/user";
import { IGameFormat } from "@/types/models/gameFormat";

export default function AddTeamModal({
  modalRef,
}: {
  modalRef: React.RefObject<GeneralModalRef>;
}) {
  const api = useApi();
  const { user } = useUserStore();
  const orgId = user?.organization?.id;

  const [formData, setFormData] = useState({
    year: "",
    gender: "",
    selectedCoaches: new Set<string>(),
    format: "",
  });

  // Fetch existing teams to get used years
  const { data: teamsData, isLoading: isLoadingTeams } =
    api.teams.useByOrganization(orgId);

  // Generate year options based on existing teams and current year
  const currentYear = new Date().getFullYear();
  const usedYears = Array.from(
    new Set((teamsData?.data || []).map((team) => team.year))
  ).sort((a, b) => b - a); // Sort years in descending order

  console.log("Debug year options:", {
    currentYear,
    usedYears,
    teamsData: teamsData?.data,
  });

  // Fetch gender options from existing teams
  const genderOptions = Array.from(
    new Set((teamsData?.data || []).map((team) => team.gender))
  ).map((gender) => ({
    key: gender,
    label: gender,
  }));

  // Add default options if none exist
  if (genderOptions.length === 0) {
    genderOptions.push(
      { key: "Pojkar", label: "Pojkar" },
      { key: "Flickor", label: "Flickor" },
      { key: "Mix", label: "Mix" }
    );
  }

  // Fetch available coaches
  const { data: coachesData, isLoading: isLoadingCoaches } =
    api.users.useFilterUsers({
      organizationId: orgId,
      role: "USER",
    });

  console.log("Debug coaches data:", {
    orgId,
    coachesData,
    isLoadingCoaches,
    coachesCount: coachesData?.data?.length,
    role: "USER",
  });

  // Fetch game formats
  const { data: gameFormatsData, isLoading: isLoadingFormats } =
    api.gameformats.useList();

  const { mutate: createTeam, isPending } = api.teams.useCreate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!orgId) {
      addToast({
        title: "Fel",
        description: "Föreningen kunde inte hittas",
        icon: "mingcute:close-circle-fill",
      });
      return;
    }

    // Get selected coach objects
    const selectedCoachObjects = (coachesData?.data || [])
      .filter((coach) => formData.selectedCoaches.has(coach.id))
      .map((coach) => ({
        ...coach,
        profileImage: coach.profileImage || "",
      }));

    // Get selected game format
    const selectedFormat = gameFormatsData?.data.find(
      (format) => format.id === formData.format
    );

    // Ensure year is a number
    const year = parseInt(formData.year);
    if (isNaN(year)) {
      addToast({
        title: "Fel",
        description: "Årskull måste vara ett giltigt nummer",
        icon: "mingcute:close-circle-fill",
      });
      return;
    }

    console.log("Debug team creation:", {
      year,
      gender: formData.gender,
      organizationID: orgId,
      coaches: selectedCoachObjects,
      format: selectedFormat,
      formData,
    });

    createTeam(
      {
        year,
        gender: formData.gender,
        organizationID: orgId,
        coaches: selectedCoachObjects,
        format: selectedFormat,
      },
      {
        onSuccess: () => {
          addToast({
            title: "Lag skapat",
            description: "Laget har skapats framgångsrikt",
            icon: "mingcute:check-circle-fill",
          });
          modalRef.current?.close();
        },
        onError: (error) => {
          console.error("Team creation error:", error);
          addToast({
            title: "Fel",
            description:
              error.message || "Ett fel uppstod när laget skulle skapas",
            icon: "mingcute:close-circle-fill",
          });
        },
      }
    );
  };

  return (
    <GeneralModal
      ref={modalRef}
      title="Skapa nytt lag"
      aria-label="Skapa nytt lag"
    >
      {(data) => (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="year" className="block text-sm font-medium mb-1">
              Årskull
            </label>
            <Select
              id="year"
              selectedKeys={
                formData.year ? new Set([formData.year]) : new Set()
              }
              onSelectionChange={(keys) => {
                const selectedYear = Array.from(keys)[0] as string;
                console.log("Selected year:", selectedYear); // Debug log
                setFormData({
                  ...formData,
                  year: selectedYear,
                });
              }}
              required
              isLoading={isLoadingTeams}
            >
              {usedYears.map((year) => (
                <SelectItem key={year.toString()}>{year}</SelectItem>
              ))}
            </Select>
          </div>

          <div>
            <label htmlFor="gender" className="block text-sm font-medium mb-1">
              Kön
            </label>
            <Select
              id="gender"
              selectedKeys={[formData.gender]}
              onSelectionChange={(keys) =>
                setFormData({
                  ...formData,
                  gender: Array.from(keys)[0] as string,
                })
              }
              required
              isLoading={isLoadingTeams}
            >
              {genderOptions.map((option) => (
                <SelectItem key={option.key}>{option.label}</SelectItem>
              ))}
            </Select>
          </div>

          <div>
            <label htmlFor="format" className="block text-sm font-medium mb-1">
              Spelform
            </label>
            <Select
              id="format"
              selectedKeys={[formData.format]}
              onSelectionChange={(keys) =>
                setFormData({
                  ...formData,
                  format: Array.from(keys)[0] as string,
                })
              }
              required
              isLoading={isLoadingFormats}
            >
              {(gameFormatsData?.data || []).map((format) => (
                <SelectItem key={format.id}>{format.name}</SelectItem>
              ))}
            </Select>
          </div>

          <div>
            <label htmlFor="coaches" className="block text-sm font-medium mb-2">
              Tränare
            </label>
            <div id="coaches" className="space-y-2 max-h-48 overflow-y-auto">
              {isLoadingCoaches ? (
                <div className="text-center text-default-400">
                  Laddar tränare...
                </div>
              ) : (coachesData?.data || []).length === 0 ? (
                <div className="text-center text-default-400">
                  Inga tränare tillgängliga
                </div>
              ) : (
                (coachesData?.data || []).map((coach) => (
                  <div key={coach.id} className="flex items-center gap-2">
                    <Checkbox
                      id={`coach-${coach.id}`}
                      isSelected={formData.selectedCoaches.has(coach.id)}
                      onValueChange={(isSelected) => {
                        const newSelectedCoaches = new Set(
                          formData.selectedCoaches
                        );
                        if (isSelected) {
                          newSelectedCoaches.add(coach.id);
                        } else {
                          newSelectedCoaches.delete(coach.id);
                        }
                        setFormData({
                          ...formData,
                          selectedCoaches: newSelectedCoaches,
                        });
                      }}
                    />
                    <label htmlFor={`coach-${coach.id}`}>
                      {coach.firstName} {coach.lastName}
                    </label>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button color="primary" type="submit" isLoading={isPending}>
              Skapa lag
            </Button>
            <Button
              color="default"
              variant="light"
              onPress={() => modalRef.current?.close()}
            >
              Avbryt
            </Button>
          </div>
        </form>
      )}
    </GeneralModal>
  );
}
