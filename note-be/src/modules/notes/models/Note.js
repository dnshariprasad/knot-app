import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["message", "link", "location", "date", "ids"],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    tags: [
      {
        type: String,
        trim: true,
        lowercase: true,
      },
    ],
    body: String,


    // Link type fields
    url: String,

    // Location type fields
    coordinates: {
      latitude: Number,
      longitude: Number,
    },
    address: String,

    // Date type fields
    targetDate: Date,

    // IDs type fields
    referenceId: String,

    isPinned: {
      type: Boolean,
      default: false,
    },
    isArchived: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// Index for faster queries
noteSchema.index({ userId: 1, isArchived: 1, createdAt: -1 });
noteSchema.index({ userId: 1, type: 1 });
noteSchema.index({ userId: 1, tags: 1 });
noteSchema.index({ userId: 1, isPinned: 1 });

export const Note = mongoose.model("Note", noteSchema);
