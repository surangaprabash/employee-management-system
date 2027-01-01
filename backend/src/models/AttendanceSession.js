import mongoose from "mongoose";

const attendanceSessionSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    workDate: { type: String, required: true },
    shift: { type: String, required: true },
    checkInAt: { type: Date, required: true },
    checkOutAt: { type: Date, default: null },
    status: { type: String, enum: ["open", "completed", "reset"], default: "open" },
  },
  { timestamps: true }
);

// The database allows only one open session per employee
attendanceSessionSchema.index(
  { employee: 1 },
  { unique: true, partialFilterExpression: { status: "open" } }
);
attendanceSessionSchema.index({ employee: 1, workDate: 1 });

export default mongoose.model("AttendanceSession", attendanceSessionSchema);