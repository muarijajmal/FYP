import mongoose from "mongoose";

const interviewTrainingSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    q1: {
      type: String,
      required: true,
      enum: ["kitchen", "bathroom", "living"],
    },
    q2: {
      type: String,
      required: true,
      enum: ["soap", "gas", "nothing"],
    },
    q3: {
      type: String,
      required: true,
      enum: ["after", "before"],
    },
    q4: {
      type: String,
      required: true,
      enum: ["share", "confidential"],
    },
    q5: {
      type: String,
      required: true,
      enum: ["p1", "p2"],
    },
    q6: {
      type: String,
      required: true,
      enum: ["acids", "water"],
    },
    q7: {
      type: String,
      required: true,
      enum: ["star1", "star2"],
    },
    q8: {
      type: String,
      required: true,
      enum: ["t1", "t2"],
    },
    q9: {
      type: String,
      required: true,
      enum: ["s1", "s2"],
    },
    q10: {
      type: String,
      required: true,
      enum: ["h1", "h2"],
    },
    score: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["pending", "passed", "failed"],
      default: "pending",
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

const InterviewTraining = mongoose.model(
  "InterviewTraining",
  interviewTrainingSchema,
);
export { InterviewTraining };
