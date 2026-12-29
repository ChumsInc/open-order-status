import type {OpenOrderStatusBody, SalesOrderHeader, SalesOrderWithStatus} from "chums-types";
export type BasicCustomer = Pick<SalesOrderHeader, 'ARDivisionNo'|'CustomerNo'|'BillToName'>
export type OpenOrderStatusGroup = 'shipping' | 'cs' | 'imp';

export interface OpenOrderStatusCode {
    id: number;
    statusCode: string;
    statusDescription: string;
    statusType: OpenOrderStatusGroup;
    colorCode: string;
    priority: number;
}

export interface ARDivisionList {
    [key:string]: string;
}

export interface ARDivisionResponse {
    ARDivisionNo: string;
    ARDivisionDesc: string;
}

export interface CustomerList {
    [key: string]: BasicCustomer;
}

export interface StatusHistoryRow {
    StatusCode: string;
    User: string;
    Notes?: string;
    timestamp: string;
}

export interface SalesOrderStatusRow {
    SalesOrderNo: string;
    StatusCode: string|null;
    colorCode?: string|null;
    Notes: string|null;
    User: string|null;
    StatusType?: string|null;
    statusHistory?: StatusHistoryRow[]|null;
    timestamp: string|null;
}

export interface SalesOrderLineComments {
    SalesOrderNo: string;
    lineComments: string;
}

export interface SalesOrderRow extends SalesOrderWithStatus {
    saving?: boolean;
    errorMessage?: string;
}

export interface SalesOrderGroup {
    count: number;
    expanded: boolean;
    row:SalesOrderRow;
    salesOrders: SalesOrderRow[];
    saving?: boolean;
}

export interface SalesOrderGroupList {
    [key:string]: SalesOrderGroup;
}

export type SalesOrderStatusGroup = 'onTime'|'late'|'backorder'|'onCancelDate'|'pastCancelDate'|'invoicing'|'edi'|'web'|'chums'|'test';
export interface GroupTotal {
    count: number;
    value: string|number;
}

export type SalesOrderTotals = {
    [key in SalesOrderStatusGroup]: GroupTotal;
};

export interface SalesOrderStatusData extends Pick<SalesOrderStatusRow, 'SalesOrderNo'> {
    StatusCode?: string|null;
    Notes?: string|null;
    groupKey: string;
}

export interface ToggleExpandOrder {
    groupKey: string;
    nextPage?: number;
}

export interface SortProps<T = unknown> {
    field: keyof T;
    ascending: boolean;
}

export interface OpenOrderStatusGroupBody extends Omit<OpenOrderStatusBody, 'state'> {
    state?: string;
    groupKey: string;
}

export interface SaveOrderStatusBody extends OpenOrderStatusBody {
    groupKey: string;
}
