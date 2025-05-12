import { IconfigBackendSection } from "@/types/configBackend";
//function to simplify writing code when getting content or title from backend config file
export default function findNameHelper(arr: IconfigBackendSection[], str: string) {
    return arr.find((item: IconfigBackendSection) => item.id === str)
}