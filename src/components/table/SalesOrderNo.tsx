import type {SalesOrderRow} from "../../types";
import {groupKey} from "@/ducks/orders/utils";
import {type RootState, useAppDispatch, useAppSelector} from "@/app/configureStore";
import {selectOrderGroup, selectSalesOrderNo, selectSort} from "@/ducks/orders/selectors";
import SalesOrderLink from "./SalesOrderLink";
import SalesOrderNoRange from "./SalesOrderNoRange";
import {toggleExpandGroup} from "@/ducks/orders/actions";
import {VALUE_VARIES} from "@/utils/utils";
import SalesOrderToggle from "./SalesOrderToggle";
import type {SortProps} from "chums-types";

const SalesOrderNo = ({row}:{row: SalesOrderRow}) => {
    const dispatch = useAppDispatch();
    const key = groupKey(row);
    const group = useAppSelector((state: RootState) => selectOrderGroup(state, key));
    const sort:SortProps<SalesOrderRow> = useAppSelector(selectSort);
    const salesOrderFilter = useAppSelector(selectSalesOrderNo);

    const clickHandler = () => {
        const field:keyof SalesOrderRow = sort.field;
        if (row[field] === VALUE_VARIES) {
            return;
        }
        dispatch(toggleExpandGroup({groupKey: key}));
    }
    if (!key) {
        return null;
    }
    if (group?.count === 1 || !!salesOrderFilter) {
        return (
            <SalesOrderLink salesOrderNo={row.SalesOrderNo}/>
        )
    }
    if (group?.expanded) {
        return (
            <div className="d-flex justify-content-between">
                <SalesOrderLink salesOrderNo={row.SalesOrderNo}/>
                <SalesOrderToggle row={row}/>
            </div>
        )
    }

    return (
        <>
            <SalesOrderNoRange row={row}
                               salesOrderNos={group?.salesOrders.map(row => row.SalesOrderNo) ?? []}
                               onClick={clickHandler}/>
        </>

    )
}
export default SalesOrderNo;
