import { IUser } from "./user";
import { ISeat } from "./seat";
import { ITrainer } from "./trainer";

export interface IOrganization {
  id: string;
  name: string;
  subscription?: {
    id: string;
    seatLimit: number;
    status: boolean;
  } | null;
  seats: ISeat[];
  users: ITrainer[];
  owner: IUser;
  logo: string;
  introText: string;
}

export interface Organization {
  id: string;
  name: string;
  ownerId: string;
}

export interface IOrgProfile {
  introText: string;
  colors?: string;
  logo: string;
}
