import type {BasicCustomer} from "@/types/index";
import dayjs from "dayjs";
import type {ErrorResponse, SalesOrderWithStatus} from "chums-types";

export function customerKey(val: { ARDivisionNo: string, CustomerNo: string }): string {
    return `${val.ARDivisionNo}-${val.CustomerNo}`;
}

export function basicCustomer({ARDivisionNo, CustomerNo, BillToName}: SalesOrderWithStatus): BasicCustomer {
    return {ARDivisionNo, CustomerNo, BillToName};
}

export const customerSorter = (a: BasicCustomer, b: BasicCustomer) => customerKey(a) > customerKey(b) ? 1 : -1;

export const VALUE_VARIES = '--VARIES--';


export const dateCreated = (row: Pick<SalesOrderWithStatus, 'DateCreated' | 'TimeCreated'>): string | null => {
    if (!row.DateCreated || !row.TimeCreated || !dayjs(row.DateCreated).isValid()) {
        return null;
    }
    return dayjs(row.DateCreated).add(+row.TimeCreated, 'hours').format('MM/DD/YY HH:mm')
}

export const dateUpdated = (row: Pick<SalesOrderWithStatus, 'DateUpdated' | 'TimeUpdated'>): string | null => {
    if (!row.DateUpdated || !row.TimeUpdated || !dayjs(row.DateUpdated).isValid()) {
        return null;
    }
    return dayjs(row.DateUpdated).add(+row.TimeUpdated, 'hours').format('MM/DD/YY HH:mm');
}

export interface ContainerElement extends HTMLDivElement {
    dataset: {
        showEdi?: string;
        showWeb?: string;
        showTest?: string;
        refreshInterval?: string;
        defaultDays?: string;
    }
}

export const getContainerEl = (): ContainerElement | null => {
    return document.querySelector('#apps-open-order-status') as HTMLDivElement;
}

export function isErrorResponse<T = unknown>(arg: T | ErrorResponse): arg is ErrorResponse {
    return (arg as ErrorResponse).error !== undefined;
}
