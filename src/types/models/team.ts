export interface ITeam {
  id: string;
  year: number;
  gender: string;
  organizationID: string;
}

export interface TeamItemProps {
  team: ITeam;
}

export interface TeamListProps {
  teams: ITeam[];
}
