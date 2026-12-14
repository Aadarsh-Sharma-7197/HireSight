import mongoose from "mongoose";

const jobCacheSchema = new mongoose.Schema(
  {
    cacheKey: { type: String, required: true, unique: true, index: true },
    provider: { type: String, required: true },
    domain: { type: String, required: true },
    payload: { type: mongoose.Schema.Types.Mixed, required: true },
    fetchedAt: { type: Date, default: Date.now },
    expiresAt: { type: Date, required: true, index: { expireAfterSeconds: 0 } },
  },
  { timestamps: true },
);

export const JobCache = mongoose.model("JobCache", jobCacheSchema);
