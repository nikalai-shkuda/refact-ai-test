import { Card as MuiCard } from '@mui/material';

export default function Card({ children, ...props }) {
  return <MuiCard sx={{ borderRadius: 3, ...props.sx }}>{children}</MuiCard>;
}
