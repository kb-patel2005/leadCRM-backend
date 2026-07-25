import mongoose from "mongoose";


const activitySchema = new mongoose.Schema(
  {

    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true
    },


    performedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },


    action: {
      type: String,
      required: true
    },


    oldValue: {
      type: String
    },


    newValue: {
      type: String
    }

  },
  {
    timestamps: true
  }
);


const Activity = mongoose.model("Activity", activitySchema);

export default Activity;