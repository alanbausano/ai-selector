import { ClarificationMessage } from "./components/ClarificationMessage";
import { CommandInput } from "./components/CommandInput";
import { ProjectList } from "./components/ProjectList";
import { SelectedProjectDetails } from "./components/SelectedProjectDetails";
import { Container, Stack } from "@mui/material";

export default function App() {
  return (
    <Container maxWidth="sm">
      <Stack spacing={2} mt={4}>
        <CommandInput />
        <ClarificationMessage />
        <SelectedProjectDetails />
        <ProjectList />
      </Stack>
    </Container>
  );
}
