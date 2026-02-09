import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Stack,
  Fade,
} from "@mui/material";
import { useProjectsStore } from "../store/useProjectsStore";
import { type Project } from "../types/ai";

export function SelectedProjectDetails() {
  const selectedId = useProjectsStore((s) => s.selectedProjectId);
  const allProjects = useProjectsStore((s) => s.allProjects);

  if (!selectedId) return null;

  const project: Project | undefined = allProjects.find(
    (p) => p.id === selectedId,
  );

  if (!project) return null;

  return (
    <Fade in>
      <Box>
        <Card variant="outlined">
          <CardContent>
            <Stack spacing={2}>
              <Typography variant="h6">{project.title}</Typography>

              <Stack direction="row" spacing={1}>
                <Chip label={project.type} />
                <Chip
                  label={project.status}
                  color={project.status === "finished" ? "success" : "default"}
                />
                <Chip label={project.year} />
              </Stack>

              <Typography variant="body2" color="text.secondary">
                This project was selected by an AI command.
              </Typography>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Fade>
  );
}
