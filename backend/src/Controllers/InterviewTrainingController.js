import { InterviewTraining } from "../models/InterviewTrainingSchema.js";

const submitInterviewTraining = async (req, res) => {
  try {
    const { fullName, email, q1, q2, q3, q4, q5, q6, q7, q8, q9, q10 } =
      req.body;

    // Check if already submitted
    const existingSubmission = await InterviewTraining.findOne({
      email: email,
    });

    if (existingSubmission) {
      return res.status(400).json({
        success: false,
        message: "You have already submitted the assessment",
      });
    }

    // Create new submission
    const submission = await InterviewTraining.create({
      fullName,
      email,
      q1,
      q2,
      q3,
      q4,
      q5,
      q6,
      q7,
      q8,
      q9,
      q10,
    });

    res.status(201).json({
      success: true,
      message: "Assessment submitted successfully",
      data: {
        score: submission.score,
        status: submission.status,
        totalQuestions: 10,
      },
    });
  } catch (error) {
    console.error("Submission Error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const getSubmissions = async (req, res) => {
  try {
    const submissions = await InterviewTraining.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: submissions.length,
      data: submissions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch submissions",
      error: error.message,
    });
  }
};

const getSubmissionByEmail = async (req, res) => {
  try {
    const { email } = req.params;

    const submission = await InterviewTraining.findOne({ email });

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: "No submission found for this email",
      });
    }

    res.status(200).json({
      success: true,
      data: submission,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch submission",
      error: error.message,
    });
  }
};

export { submitInterviewTraining, getSubmissions, getSubmissionByEmail };
