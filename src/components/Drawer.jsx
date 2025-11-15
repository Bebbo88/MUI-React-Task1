import { Drawer, List, ListItem, ListItemText } from "@mui/material";

export default function DrawerDemo() {
  return (
    <Drawer open={true} variant="persistent">
      <List>
        <ListItem button>
          <ListItemText primary="Inbox" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Starred" />
        </ListItem>
      </List>
    </Drawer>
  );
}
