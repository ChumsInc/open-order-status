import MenuItem, {type MenuItemProps} from "@mui/material/MenuItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import type {ReactNode} from "react";

export interface CheckedMenuItemProps extends MenuItemProps {
    checked?:boolean;
    colorCode?: string;
    count?: number;
    children: ReactNode;
}

const CheckedMenuItem = ({checked, colorCode, count, children, ...rest}:CheckedMenuItemProps) => {
    return (
        <MenuItem {...rest} selected={checked} autoFocus={checked}>
            {checked && (
                <ListItemIcon>
                    <span className="bi-check-lg" />
                </ListItemIcon>
            )}
            <ListItemText inset={!checked}>
                <Stack direction="row" sx={{alignItems: 'center'}} component="div" useFlexGap>
                    <Box sx={{width: '10px', height: '10px', mr: 1}} className={`bg-${colorCode}`} />
                    <Box sx={{flex: '1 1 auto'}}>{children}</Box>
                    <Box>
                        {!!count && <span className="ms-1">({count})</span>}
                    </Box>
                </Stack>
            </ListItemText>
        </MenuItem>
    )
}

export default CheckedMenuItem;
