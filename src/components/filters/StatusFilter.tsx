import {startTransition, useEffect, useState} from "react";
import {useAppDispatch, useAppSelector} from "@/app/configureStore.ts";
import {useSelector} from "react-redux";
import {selectStatusFilter} from "@/ducks/orders/selectors.ts";
import OrderStatusSelect from "../../ducks/order-status/OrderStatusSelect";
import classNames from "classnames";
import {selectStatusByCode, selectStatusList} from "@/ducks/order-status";
import {setStatusFilter} from "@/ducks/orders/actions.ts";
import type {OpenOrderStatusCode} from "../../types";
import {statusButtonClassName} from "@/ducks/order-status/utils.ts";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Button from "react-bootstrap/Button";

function StatusFilter() {
    const dispatch = useAppDispatch();
    const statusCode = useSelector(selectStatusFilter);
    const list = useAppSelector(selectStatusList);
    const currentStatus = useAppSelector(state => selectStatusByCode(state, statusCode));
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [current, setCurrent] = useState<OpenOrderStatusCode | null>(null);

    useEffect(() => {
        startTransition(() => {
            const [current] = list.filter(sc => sc.statusCode === statusCode);
            setCurrent(current ?? null);
        })
    }, [statusCode, list]);

    const statusChangeHandler = (code: string | null) => {
        dispatch(setStatusFilter(code));
        setAnchorEl(null)
    }

    const clearStatusHandler = () => {
        dispatch(setStatusFilter(null));
    }

    return (
        <div>
            <ButtonGroup size="sm" className="btn-group btn-group-sm">
                <button className={classNames(
                    'btn',
                    statusButtonClassName({statusCode: current?.statusCode, colorCode: current?.colorCode}))}
                        onClick={(ev) => setAnchorEl(ev.currentTarget)}>
                    {(currentStatus?.statusDescription ?? statusCode) || 'Filter by Status'}
                </button>
                <Button variant="outline-secondary" aria-label="Clear Status Filter"
                        disabled={!current}
                        onClick={clearStatusHandler}>
                    <span className="btn-close"/>
                </Button>
            </ButtonGroup>
            <OrderStatusSelect value={statusCode ?? null} anchorEl={anchorEl}
                               onChange={statusChangeHandler} onClose={() => setAnchorEl(null)}/>
        </div>
    )
}

StatusFilter.displayName = 'StatusFilter';
export default StatusFilter;
