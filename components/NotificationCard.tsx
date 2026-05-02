import {
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import { CampusNotification } from "@/lib/api";

type Props = {
  item: CampusNotification;
  viewed: boolean;
  onViewed: (id: string) => void;
};

const typeColor = {
  Placement: "success",
  Result: "primary",
  Event: "warning",
} as const;

export default function NotificationCard({ item, viewed, onViewed }: Props) {
  return (
    <Card
      sx={{
        borderLeft: 6,
        borderColor:
          item.Type === "Placement"
            ? "success.main"
            : item.Type === "Result"
            ? "primary.main"
            : "warning.main",
      }}
    >
      <CardContent>
        <Stack spacing={1.5}>
          <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
            <Chip label={item.Type} color={typeColor[item.Type]} size="small" />
            <Chip
              label={viewed ? "Viewed" : "New"}
              color={viewed ? "default" : "error"}
              size="small"
            />
          </Stack>

          <Typography variant="h6" fontWeight={700}>
            {item.Message}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            {new Date(item.Timestamp).toLocaleString()}
          </Typography>

          {!viewed && (
            <Button
              variant="outlined"
              size="small"
              onClick={() => onViewed(item.ID)}
              sx={{ width: "fit-content" }}
            >
              Mark as viewed
            </Button>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}