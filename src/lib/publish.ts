import { PublishStatus } from "@prisma/client";

export function publicStatusFilter() {
  const now = new Date();
  return {
    OR: [
      { status: PublishStatus.PUBLISHED },
      { status: PublishStatus.SCHEDULED, scheduledAt: { lte: now } },
    ],
  };
}

export function isPubliclyVisible(item: {
  status: PublishStatus;
  scheduledAt?: Date | null;
}) {
  if (item.status === PublishStatus.PUBLISHED) return true;
  if (item.status === PublishStatus.SCHEDULED && item.scheduledAt) {
    return item.scheduledAt <= new Date();
  }
  return false;
}

export function resolvePublishFields(status: PublishStatus, scheduledAt?: Date | null) {
  const now = new Date();
  if (status === PublishStatus.PUBLISHED) {
    return { publishedAt: now, scheduledAt: scheduledAt ?? null };
  }
  if (status === PublishStatus.SCHEDULED) {
    return { publishedAt: null, scheduledAt: scheduledAt ?? now };
  }
  return { publishedAt: null, scheduledAt: scheduledAt ?? null };
}
