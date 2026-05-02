"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  AppBar,
  Box,
  Button,
  CircularProgress,
  Container,
  Divider,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import NotificationCard from "@/components/NotificationCard";
import NotificationFilters from "@/components/NotificationFilters";
import {
  CampusNotification,
  getNotifications,
  NotificationType,
} from "@/lib/api";
import { logEvent } from "@/lib/logger";
import { getPriorityItems } from "@/lib/priority";

export default function Home() {
  const [notifications, setNotifications] = useState<CampusNotification[]>([]);
  const [type, setType] = useState<NotificationType | "All">("All");
  const [limit, setLimit] = useState(10);
  const [priorityCount, setPriorityCount] = useState(10);
  const [page, setPage] = useState(1);
  const [viewedIds, setViewedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const priorityItems = useMemo(() => {
    return getPriorityItems(notifications, priorityCount);
  }, [notifications, priorityCount]);

  async function loadNotifications() {
    try {
      setLoading(true);
      setError("");

      await logEvent("frontend", "info", "api", "Fetching notifications");

      const data = await getNotifications(page, limit, type);
      setNotifications(data);

      await logEvent("frontend", "info", "api", "Notifications loaded successfully");
    } catch {
      setError("Could not load notifications. Please try again.");
      await logEvent("frontend", "error", "api", "Failed to fetch notifications");
    } finally {
      setLoading(false);
    }
  }

  function saveViewedIds(ids: string[]) {
    setViewedIds(ids);
    localStorage.setItem("viewed-notifications", JSON.stringify(ids));
  }

  async function markOneAsViewed(id: string) {
    const updatedIds = Array.from(new Set([...viewedIds, id]));
    saveViewedIds(updatedIds);

    await logEvent("frontend", "info", "ui", "Marked one notification as viewed");
  }

  async function markAllAsViewed() {
    const currentPageIds = notifications.map((item) => item.ID);
    const updatedIds = Array.from(new Set([...viewedIds, ...currentPageIds]));
    saveViewedIds(updatedIds);

    await logEvent("frontend", "info", "ui", "Marked all visible notifications as viewed");
  }

  async function changeType(value: NotificationType | "All") {
    setType(value);
    setPage(1);

    await logEvent("frontend", "info", "filter", "Notification type filter changed");
  }

  async function changeLimit(value: number) {
    setLimit(value);
    setPage(1);

    await logEvent("frontend", "info", "filter", "Notification limit changed");
  }

  async function changePriorityCount(value: number) {
    setPriorityCount(value);

    await logEvent("frontend", "info", "filter", "Priority count changed");
  }

  async function goPrevious() {
    setPage((current) => Math.max(1, current - 1));

    await logEvent("frontend", "info", "pagination", "User clicked previous page");
  }

  async function goNext() {
    setPage((current) => current + 1);

    await logEvent("frontend", "info", "pagination", "User clicked next page");
  }

  async function refreshNotifications() {
    await logEvent("frontend", "info", "ui", "User refreshed notifications");
    await loadNotifications();
  }

  useEffect(() => {
    const stored = localStorage.getItem("viewed-notifications");

    if (stored) {
      setViewedIds(JSON.parse(stored));
    }

    logEvent("frontend", "info", "page", "Dashboard opened");
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [page, limit, type]);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f4f6f8" }}>
      <AppBar position="static" elevation={0}>
        <Toolbar>
          <Box>
            <Typography variant="h5" fontWeight={800}>
              Campus Notifications
            </Typography>
            <Typography variant="body2">
              Placements, Results and Events Updates
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack spacing={4}>
          <Box>
            <Typography variant="h4" fontWeight={800}>
              Notification Center
            </Typography>
            <Typography color="text.secondary">
              Important campus updates are sorted by priority and latest time.
            </Typography>
          </Box>

          <NotificationFilters
            type={type}
            limit={limit}
            priorityCount={priorityCount}
            page={page}
            onTypeChange={changeType}
            onLimitChange={changeLimit}
            onPriorityChange={changePriorityCount}
            onPrev={goPrevious}
            onNext={goNext}
          />

          <Stack direction="row" spacing={2}>
            <Button variant="outlined" onClick={markAllAsViewed}>
              Mark all as viewed
            </Button>
            <Button variant="outlined" onClick={refreshNotifications}>
              Refresh
            </Button>
          </Stack>

          {loading && (
            <Stack sx={{ alignItems: "center", py: 5 }}>
              <CircularProgress />
            </Stack>
          )}

          {error && (
            <Alert
              severity="error"
              action={
                <Button color="inherit" size="small" onClick={refreshNotifications}>
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          )}

          {!loading && !error && notifications.length === 0 && (
            <Alert severity="info">No notifications found.</Alert>
          )}

          {!loading && !error && notifications.length > 0 && (
            <>
              <Box>
                <Typography variant="h5" fontWeight={800} gutterBottom>
                  Priority Inbox
                </Typography>
                <Typography color="text.secondary" mb={2}>
                  Top notifications based on Placement, Result, Event and latest
                  timestamp.
                </Typography>

                <Stack spacing={2}>
                  {priorityItems.map((item) => (
                    <NotificationCard
                      key={item.ID}
                      item={item}
                      viewed={viewedIds.includes(item.ID)}
                      onViewed={markOneAsViewed}
                    />
                  ))}
                </Stack>
              </Box>

              <Divider />

              <Box>
                <Typography variant="h5" fontWeight={800} gutterBottom>
                  All Notifications
                </Typography>

                <Stack spacing={2}>
                  {notifications.map((item) => (
                    <NotificationCard
                      key={item.ID}
                      item={item}
                      viewed={viewedIds.includes(item.ID)}
                      onViewed={markOneAsViewed}
                    />
                  ))}
                </Stack>
              </Box>
            </>
          )}
        </Stack>
      </Container>
    </Box>
  );
}