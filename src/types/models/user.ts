import { IOrganization } from "./organization";
import { ICourse } from "./course";
import { IOrgCourse } from "./orgCourse";

export interface IUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  organizationId: string;
  organization?: IOrganization;
  role: string;
  courses?: ICourse[];
  OrgCourse: IOrgCourse[];
}
