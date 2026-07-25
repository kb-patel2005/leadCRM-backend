import mongoose from "mongoose";


const leadSchema = new mongoose.Schema(
  {

    name: {
      type: String,
      required: true,
      trim: true
    },


    email: {
      type: String,
      required: true,
      lowercase: true
    },


    phone: {
      type: String
    },


    company: {
      type: String
    },


    message: {
      type: String
    },


    status: {
      type: String,
      enum: [
        "NEW",
        "CONTACTED",
        "QUALIFIED",
        "PROPOSAL_SENT",
        "WON",
        "LOST"
      ],
      default: "NEW"
    },


    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },


    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    }

  },
  {
    timestamps: true
  }
);


const Lead = mongoose.model("Lead", leadSchema);

export default Lead;