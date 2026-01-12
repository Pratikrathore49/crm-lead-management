import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    leadSource: {
      type: String,
      required: true,
      enum: ["LinkedIn","InstaGram","Youtube","Whatsapp", "Website", "Referral", "Email", "Other"]
    },
    leadStatus: {
      type: String,
      required: true,
      enum: ["New", "Contacted", "In Progress", "Converted", "Lost"]
    },
    expectedValue: {
      type: Number,
      default: 0
    },
    notes: {
      type: String
    },
    person: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Person",
      required: true
    }
  },
  { timestamps: true }
);

export const Lead = mongoose.model("Lead", leadSchema);
