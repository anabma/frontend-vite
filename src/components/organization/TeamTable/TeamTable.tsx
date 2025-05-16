import { useRef, useState } from "react";
import {
  Button,
  Chip,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { addToast } from "@heroui/react";

import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { useApi } from "@/services/useApi";
import { ITeam } from "@/types/models/team";
import { Id } from "@/services/api/types";
import AddTeamModal from "./AddTeamModal";
import ManageTeamModal from "./ManageTeamModal";
import DataTable from "@/components/common/DataTable";
import { Column } from "@/components/common/DataTable";

interface TeamTableProps {
  orgId: string;
}

export default function TeamTable({ orgId }: TeamTableProps) {
  const api = useApi();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<ITeam | null>(null);

  const addTeamModalRef = useRef<GeneralModalRef>(null);
  const manageTeamModalRef = useRef<GeneralModalRef>(null);

  const { data: teamsData, refetch: refetchTeams } = api.teams.useList({
    organizationId: orgId,
  });

  const { mutate: deleteTeam } = api.teams.useDelete();

  const handleDeleteTeam = (teamId: Id) => {
    setIsLoading(true);
    deleteTeam(teamId, {
      onSuccess: () => {
        addToast({
          title: "Lag borttaget",
          description: "Laget har tagits bort",
          icon: "mingcute:check-circle-fill",
        });
        refetchTeams();
        setIsLoading(false);
      },
      onError: (error) => {
        console.error("Error deleting team:", error);
        addToast({
          title: "Fel",
          description: "Kunde inte ta bort laget",
          icon: "mingcute:close-circle-fill",
        });
        setIsLoading(false);
      },
    });
  };

  const handleManageTeam = (team: ITeam) => {
    setSelectedTeam(team);
    manageTeamModalRef.current?.open(team);
  };

  const columns: Column<ITeam>[] = [
    {
      name: "Årskull",
      uid: "year",
      sortable: true,
    },
    {
      name: "Kön",
      uid: "gender",
      sortable: true,
    },
    {
      name: "Spelform",
      uid: "format",
      sortable: true,
      renderCell: (team) => team.format?.name || "Ej tilldelad",
    },
    {
      name: "Tränare",
      uid: "coaches",
      sortable: true,
      renderCell: (team) => (
        <div className="flex flex-wrap gap-1">
          {team.coaches?.map((coach) => (
            <Chip key={coach.id} size="sm">
              {coach.firstName} {coach.lastName}
            </Chip>
          ))}
        </div>
      ),
    },
    {
      name: "Åtgärder",
      uid: "actions",
      renderCell: (team) => (
        <Dropdown>
          <DropdownTrigger>
            <Button isIconOnly size="sm" variant="light" isDisabled={isLoading}>
              <Icon icon="mingcute:more-2-line" />
            </Button>
          </DropdownTrigger>
          <DropdownMenu aria-label="Team actions">
            <DropdownItem key="manage" onPress={() => handleManageTeam(team)}>
              Hantera lag
            </DropdownItem>
            <DropdownItem
              key="delete"
              className="text-danger"
              color="danger"
              onPress={() => handleDeleteTeam(team.id)}
            >
              Ta bort lag
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Lag</h2>
        <Button
          color="primary"
          onPress={() => addTeamModalRef.current?.open()}
          isDisabled={isLoading}
        >
          <Icon icon="mingcute:add-line" className="mr-2" />
          Lägg till lag
        </Button>
      </div>

      <DataTable<ITeam>
        items={teamsData?.data || []}
        columns={columns}
        getRowKey={(team) => team.id}
        initialSortDescriptor={{ column: "year", direction: "descending" }}
        title="Lagöversikt"
        searchPlaceholder="Sök lag..."
        noDataContent="Inga lag hittades"
        loadingContent="Laddar lag..."
        isLoading={isLoading}
      />

      <AddTeamModal modalRef={addTeamModalRef} />
      <ManageTeamModal modalRef={manageTeamModalRef} team={selectedTeam} />
    </div>
  );
}
