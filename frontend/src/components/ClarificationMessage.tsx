import { Alert, Box, Typography } from "@mui/material";
import { useProjectsStore } from "../store/useProjectsStore";

export function ClarificationMessage() {
  const message = useProjectsStore((s) => s.lastAIMessage);

  if (!message) return null;

  return (
    <Box>
      <Alert severity="info">
        <Typography variant="body2">{message}</Typography>
      </Alert>
    </Box>
  );
}
