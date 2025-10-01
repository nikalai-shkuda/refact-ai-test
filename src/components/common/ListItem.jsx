import { ListItem as MuiListItem } from '@mui/material';

export default function ListItem({ children, ...props }) {
  return <MuiListItem {...props}>{children}</MuiListItem>;
}
