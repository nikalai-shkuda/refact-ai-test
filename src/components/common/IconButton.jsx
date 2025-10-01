import { IconButton as MuiIconButton } from '@mui/material';

export default function IconButton({ children, ...props }) {
  return <MuiIconButton {...props}>{children}</MuiIconButton>;
}
