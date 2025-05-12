export interface IconfigBackendSection {
    id: string;
    title: string;
    text: string;
}

interface IConfigBackendData {
    id: string;
    url?: string;
    sections: IconfigBackendSection[]
}

export interface IConfigBackend {
    [key: string] : IConfigBackendData;
}