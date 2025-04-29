export interface IOrganization {
  name: string;
  logo: string;
  colors: string[];
  intoText: string;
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
