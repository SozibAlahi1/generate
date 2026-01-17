import mongoose, { Schema, Model } from "mongoose";

const ActivityLogSchema = new Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: false, // Can be anonymous if we allow it, but for now we track logic
        },
        action: {
            type: String,
            default: "convert"
        },
        fileName: String,
        fileSize: Number,
        format: String,
        timestamp: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

const ActivityLog: Model<any> = mongoose.models.ActivityLog || mongoose.model("ActivityLog", ActivityLogSchema);

export default ActivityLog;
