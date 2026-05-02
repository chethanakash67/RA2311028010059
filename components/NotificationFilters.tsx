import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { NotificationType } from "@/lib/api";

type Props = {
  type: NotificationType | "All";
  limit: number;
  priorityCount: number;
  page: number;
  onTypeChange: (value: NotificationType | "All") => void;
  onLimitChange: (value: number) => void;
  onPriorityChange: (value: number) => void;
  onPrev: () => void;
  onNext: () => void;
};

export default function NotificationFilters({
  type,
  limit,
  priorityCount,
  page,
  onTypeChange,
  onLimitChange,
  onPriorityChange,
  onPrev,
  onNext,
}: Props) {
  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
        <FormControl fullWidth>
          <InputLabel>Type</InputLabel>
          <Select
            value={type}
            label="Type"
            onChange={(event) =>
              onTypeChange(event.target.value as NotificationType | "All")
            }
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel>Limit</InputLabel>
          <Select
            value={limit}
            label="Limit"
            onChange={(event) => onLimitChange(Number(event.target.value))}
          >
            <MenuItem value={10}>10</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel>Priority Count</InputLabel>
          <Select
            value={priorityCount}
            label="Priority Count"
            onChange={(event) => onPriorityChange(Number(event.target.value))}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={15}>15</MenuItem>
            <MenuItem value={20}>20</MenuItem>
          </Select>
        </FormControl>
      </Stack>

      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Button variant="contained" disabled={page === 1} onClick={onPrev}>
          Previous
        </Button>
        <Typography>Page {page}</Typography>
        <Button variant="contained" onClick={onNext}>
          Next
        </Button>
      </Stack>
    </Stack>
  );
}