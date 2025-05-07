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
  profile: IOrgProfile;
}

export interface IOrgProfile {
  introText: string;
  colors?: string;
  logo: string;
}
