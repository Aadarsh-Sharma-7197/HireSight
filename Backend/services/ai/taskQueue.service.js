import crypto from "crypto";
import { BackgroundTask } from "../../models/backgroundTask.model.js";

const DEFAULT_LEASE_MS = 45_000;

export async function createTask({ taskType, payload = {}, total = 0, createdBy = null, maxAttempts = 3 }) {
  return BackgroundTask.create({
    taskType,
    status: "pending",
    payload,
    progress: { total, processed: 0, failed: 0 },
    maxAttempts,
    createdBy,
  });
}

/**
 * Atomically acquires a pending task or a task whose lease has expired.
 */
export async function acquireTask(taskId, workerId = `worker-${crypto.randomUUID().slice(0, 8)}`) {
  const now = new Date();
  const leaseExpiresAt = new Date(now.getTime() + DEFAULT_LEASE_MS);

  return BackgroundTask.findOneAndUpdate(
    {
      _id: taskId,
      $or: [
        { status: "pending" },
        { status: "processing", leaseExpiresAt: { $lte: now } },
      ],
    },
    {
      $set: {
        status: "processing",
        leaseExpiresAt,
        lockedBy: workerId,
      },
      $inc: { attempts: 1 },
    },
    { new: true },
  );
}

export async function updateTaskProgress(taskId, { processed, total, failed = 0 }) {
  return BackgroundTask.findByIdAndUpdate(
    taskId,
    {
      $set: {
        "progress.processed": processed,
        "progress.total": total,
        "progress.failed": failed,
        leaseExpiresAt: new Date(Date.now() + DEFAULT_LEASE_MS),
      },
    },
    { new: true },
  );
}

export async function releaseTaskForContinuation(taskId, { processed, total, failed = 0 }) {
  return BackgroundTask.findByIdAndUpdate(
    taskId,
    {
      $set: {
        status: "pending",
        leaseExpiresAt: null,
        lockedBy: null,
        "progress.processed": processed,
        "progress.total": total,
        "progress.failed": failed,
      },
    },
    { new: true },
  );
}

export async function completeTask(taskId, result = null, progress = null) {
  const update = {
    status: "completed",
    leaseExpiresAt: null,
    lockedBy: null,
    lastError: null,
    result,
  };
  if (progress) update.progress = progress;
  return BackgroundTask.findByIdAndUpdate(taskId, { $set: update }, { new: true });
}

export async function failTask(taskId, errorMessage) {
  const task = await BackgroundTask.findById(taskId);
  if (!task) return null;
  const terminal = task.attempts >= task.maxAttempts;
  task.status = terminal ? "failed" : "pending";
  task.leaseExpiresAt = null;
  task.lockedBy = null;
  task.lastError = errorMessage;
  await task.save();
  return task;
}

export async function recoverExpiredTasks(limit = 5) {
  const now = new Date();
  return BackgroundTask.find({
    status: "processing",
    leaseExpiresAt: { $lte: now },
  })
    .limit(limit)
    .lean();
}
