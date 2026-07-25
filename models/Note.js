import mongoose from "mongoose";


const noteSchema = new mongoose.Schema(
  {

    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true
    },


    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },


    text: {
      type: String,
      required: true,
      trim: true
    }

  },
  {
    timestamps: true
  }
);


const Note = mongoose.model("Note", noteSchema);

export default Note;