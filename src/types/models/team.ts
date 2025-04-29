import { IUser } from "./user";

export interface ITeam {
  id: string;
  year: number;
  gender: string;
  organizationID: string;
  coaches: IUser[];
  format?: GameFormat;
}

interface GameFormat {
  id: string;
  name: string;
  ages: number[];
}

export interface TeamItemProps {
  team: ITeam;
}

export interface TeamListProps {
  teams: ITeam[];
}
