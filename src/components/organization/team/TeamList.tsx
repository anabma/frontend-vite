import React, { useMemo, useState, useCallback } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Input,
  Button,
  Pagination,
  Selection,
  SortDescriptor,
  Chip,
} from "@heroui/react";
import { Icon } from "@iconify/react";

import { TeamListProps, ITeam } from "@/types/models/team";
const columns = [
  { name: "Lagnamn", uid: "name", sortable: true },
  { name: "Årskull", uid: "year", sortable: true },
  { name: "Tränare", uid: "coaches", sortable: true },
  { name: "Spelform", uid: "format", sortable: true },
  { name: "Åtgärder", uid: "actions" },
];

export default function TeamList({ teams }: TeamListProps) {
  // Table state
  const [filterValue, setFilterValue] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<Selection>(new Set([]));
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: "name",
    direction: "ascending",
  });
  const [page, setPage] = useState(1);

  // Filter teams based on search query
  const filteredItems = useMemo(() => {
    let filteredTeams = [...teams];

    if (filterValue.trim() !== "") {
      const lowercasedFilter = filterValue.toLowerCase();

      filteredTeams = filteredTeams.filter((team) => {
        const teamName = `${team.gender} ${team.year}`.toLowerCase();

        const coachNames =
          team.coaches
            ?.map((coach) =>
              `${coach.firstName} ${coach.lastName}`.toLowerCase()
            )
            .join(" ") || "";

        // Fix: Access format.name correctly with proper type checking
        const formatName = team.format?.name?.toLowerCase() || "";

        return (
          teamName.includes(lowercasedFilter) ||
          coachNames.includes(lowercasedFilter) ||
          formatName.includes(lowercasedFilter)
        );
      });
    }

    return filteredTeams;
  }, [teams, filterValue]);

  // Handle pagination
  const pages = Math.ceil(filteredItems.length / rowsPerPage);
  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    return filteredItems.slice(start, end);
  }, [page, filteredItems, rowsPerPage]);

  // Handle sorting
  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => {
      let first, second;

      // Custom sorting logic based on column
      switch (sortDescriptor.column) {
        case "name":
          first = `${a.gender} ${a.year}`;
          second = `${b.gender} ${b.year}`;
          break;
        case "year":
          first = a.year;
          second = b.year;
          break;
        case "coaches":
          first = a.coaches?.length || 0;
          second = b.coaches?.length || 0;
          break;
        case "format":
          // Fix: Sort by format name, not the entire format object
          first = a.format?.name || "";
          second = b.format?.name || "";
          break;
        default:
          first = a[sortDescriptor.column as keyof typeof a];
          second = b[sortDescriptor.column as keyof typeof b];
      }

      // Compare values
      const cmp =
        typeof first === "number" && typeof second === "number"
          ? first - second
          : String(first || "").localeCompare(String(second || ""));

      return sortDescriptor.direction === "descending" ? -cmp : cmp;
    });
  }, [sortDescriptor, items]);

  // Render cell content based on column
  const renderCell = useCallback((team: ITeam, columnKey: React.Key) => {
    switch (columnKey) {
      case "name":
        return (
          <div className="font-medium">
            {team.gender} {team.year}
          </div>
        );
      case "year":
        return <div>{team.year}</div>;
      case "coaches":
        return (
          <div className="flex flex-col gap-1">
            {team.coaches && team.coaches.length > 0 ? (
              team.coaches.map((coach, index) => (
                <div key={index} className="text-sm">
                  {coach.firstName} {coach.lastName}
                </div>
              ))
            ) : (
              <span className="text-gray-500">Ingen tränare</span>
            )}
          </div>
        );
      case "format":
        // Fix: Display format name, not the entire object
        return (
          <Chip size="sm" variant="flat" color="primary" className="capitalize">
            {team.format?.name || "Ej angiven"}
          </Chip>
        );
      case "actions":
        return (
          <div className="flex justify-end">
            <Button
              size="sm"
              color="primary"
              variant="light"
              onPress={() => handleTeamEdit(team)}
            >
              Hantera
            </Button>
          </div>
        );
      default:
        // Handle any other properties safely
        const value = team[columnKey as keyof ITeam];

        if (value === null || value === undefined) {
          return "";
        }

        // If it's an object, convert it to a string representation
        if (typeof value === "object") {
          return JSON.stringify(value);
        }

        return String(value);
    }
  }, []);

  // Handle team edit action
  const handleTeamEdit = (team: ITeam) => {
    console.log("Edit team:", team);
  };

  // Handle rows per page change
  const onRowsPerPageChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      setRowsPerPage(Number(e.target.value));
      setPage(1);
    },
    [],
  );

  // Handle search input change
  const onSearchChange = useCallback((value: string) => {
    setFilterValue(value);
    setPage(1);
  }, []);

  // Table header content
  const topContent = useMemo(() => {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-end">
          <Input
            isClearable
            placeholder="Sök lag..."
            startContent={
              <Icon icon="mingcute:search-line" className="text-default-300" />
            }
            value={filterValue}
            onClear={() => setFilterValue("")}
            onValueChange={onSearchChange}
            className="w-full md:max-w-[40%]"
          />
          <div>
            <Button color="primary" variant="solid">
              + Lägg till lag
            </Button>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-default-400 text-sm">
            Totalt {filteredItems.length} lag
          </span>
          <label className="flex items-center text-default-400 text-sm">
            Rader per sida:
            <select
              className="bg-transparent outline-none text-default-400 ml-2"
              onChange={onRowsPerPageChange}
              value={rowsPerPage}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
              <option value="20">20</option>
            </select>
          </label>
        </div>
      </div>
    );
  }, [filterValue, onSearchChange, onRowsPerPageChange, filteredItems.length]);

  // Table footer content with pagination
  const bottomContent = useMemo(() => {
    return (
      <div className="py-2 px-2 flex justify-between items-center">
        <Pagination
          showControls
          color="primary"
          page={page}
          total={pages}
          onChange={setPage}
          className="mr-2"
        />
        <span className="text-small text-default-400">
          {selectedKeys === "all"
            ? "Alla lag markerade"
            : `${selectedKeys.size} av ${filteredItems.length} markerade`}
        </span>
      </div>
    );
  }, [selectedKeys, filteredItems.length, page, pages]);

  return (
    <div className="w-full">
      <Table
        aria-label="Lagöversikt"
        bottomContent={bottomContent}
        bottomContentPlacement="outside"
        topContent={topContent}
        topContentPlacement="outside"
        sortDescriptor={sortDescriptor}
        selectedKeys={selectedKeys}
        selectionMode="multiple"
        onSelectionChange={setSelectedKeys}
        onSortChange={setSortDescriptor}
      >
        <TableHeader columns={columns}>
          {(column) => (
            <TableColumn
              key={column.uid}
              align={column.uid === "actions" ? "end" : "start"}
              allowsSorting={column.sortable}
            >
              {column.name}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody
          emptyContent={"Inga lag hittades"}
          items={sortedItems}
          loadingContent={<div>Laddar lag...</div>}
        >
          {(item) => (
            <TableRow key={item.id}>
              {(columnKey) => (
                <TableCell>{renderCell(item, columnKey)}</TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
