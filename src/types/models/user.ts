import { IOrganization } from "./organization";
import { ICourse } from "./course";

export interface IUser {
  email: string;
  firstName: string;
  lastName: string;
  password?: string;
  organizationId?: string;
  organization?: IOrganization;
  role: string;
  courses?: ICourse[];
}
