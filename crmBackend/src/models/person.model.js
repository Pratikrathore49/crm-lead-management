import mongoose from "mongoose";

const personSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    phone: {
      type: String,
      required: true
    },
    education: {
      type: String
    },
    location: {
      type: String
    }
  },
  { timestamps: true }
);

export const Person = mongoose.model("Person", personSchema);

