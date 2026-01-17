// System Configuration Model
import mongoose, { Schema, Model } from "mongoose";

const SystemConfigSchema = new Schema(
    {
        freeLimit: {
            type: Number,
            default: 5,
        },
        premiumLimit: {
            type: Number,
            default: 1000,
        },
        // Legacy support (to be removed or mapped to freeLimit)
        dailyLimit: {
            type: Number,
            default: 5,
        },
        maintenanceMode: {
            type: Boolean,
            default: false,
        },
        announcement: {
            type: String,
            default: "",
        },
        isPublic: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

// We only need one document, but standard Mongoose pattern applies
if (mongoose.models.SystemConfig) {
    delete mongoose.models.SystemConfig;
}
const SystemConfig: Model<any> = mongoose.model("SystemConfig", SystemConfigSchema);

export default SystemConfig;
