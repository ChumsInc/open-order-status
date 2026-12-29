import type {ARDivisionList, ARDivisionResponse, OpenOrderStatusCode, SalesOrderRow} from "../types";
import {fetchJSON} from "@chumsinc/ui-utils";
import dayjs from "dayjs";
import type {ErrorResponse, OpenOrderStatusBody, SalesOrderWithStatus} from "chums-types";
import {isErrorResponse} from "@/utils/utils.ts";

export async function fetchStatusList(): Promise<OpenOrderStatusCode[]> {
    try {
        const url = '/api/v2/shipping/sales-orders/open-order-status/status-codes.json';
        const res = await fetchJSON<OpenOrderStatusCode[]>(url, {cache: 'no-cache'});
        return res ?? [];
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchStatusList()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchStatusList()", err);
        return Promise.reject(new Error('Error in fetchStatusList()'));
    }
}

export interface FetchOrdersOptions {
    imprint: boolean;
    maxDate: string | Date;
}

export async function fetchOrdersList({imprint, maxDate}: FetchOrdersOptions): Promise<SalesOrderWithStatus[]> {
    try {
        const options = new URLSearchParams();
        if (imprint) {
            options.set('type:imprint', 'on')
        }
        options.set('maxDate', dayjs(maxDate).format('YYYY-MM-DD'));
        const url = `/api/v2/shipping/sales-orders/open-order-status.json?${options.toString()}`;
        const res = await fetchJSON<SalesOrderWithStatus[] | ErrorResponse>(url, {cache: 'no-cache'});
        if (isErrorResponse(res)) {
            return Promise.reject(new Error(res.error));
        }
        return res ?? [];
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchOrdersList()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchOrdersList()", err);
        return Promise.reject(new Error('Error in fetchOrdersList()'));
    }
}

export async function postOrderStatus(arg: OpenOrderStatusBody): Promise<SalesOrderRow | null> {
    try {
        const url = `/api/v2/shipping/sales-orders/open-order-status.json`;
        const res = await fetchJSON<SalesOrderRow | ErrorResponse>(url, {method: 'POST', body: JSON.stringify(arg)});
        if (isErrorResponse(res)) {
            return Promise.reject(new Error(res.error));
        }
        return res ?? null;
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("postOrderComment()", err.message);
            return Promise.reject(err);
        }
        console.debug("postOrderComment()", err);
        return Promise.reject(new Error('Error in postOrderComment()'));
    }
}

export async function fetchARDivisions(): Promise<ARDivisionList> {
    try {
        const url = '/api/search/division.json';
        const res = await fetchJSON<{ result: ARDivisionResponse[] }>(url, {cache: 'no-cache'});
        const response: ARDivisionList = {};
        res?.result?.forEach(div => {
            response[div.ARDivisionNo] = div.ARDivisionDesc;
        });
        return response;
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchARDivisions()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchARDivisions()", err);
        return Promise.reject(new Error('Error in fetchARDivisions()'));
    }
}
