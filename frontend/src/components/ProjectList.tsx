import {
  List,
  ListItemText,
  Divider,
  Typography,
  ListItemButton,
} from "@mui/material";
import { useProjectsStore } from "../store/useProjectsStore";

export function ProjectList() {
  const projects = useProjectsStore((s) => s.visibleProjects);
  const selectedId = useProjectsStore((s) => s.selectedProjectId);

  if (projects.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary">
        No projects match your command.
      </Typography>
    );
  }

  return (
    <List>
      {projects.map((p, index) => (
        <div key={p.id}>
          <ListItemButton
            selected={p.id === selectedId}
            sx={{ cursor: "default" }}
          >
            <ListItemText
              primary={p.title}
              secondary={`${p.type} • ${p.status} • ${p.year}`}
            />
          </ListItemButton>

          {index < projects.length - 1 && <Divider />}
        </div>
      ))}
    </List>
  );
}
