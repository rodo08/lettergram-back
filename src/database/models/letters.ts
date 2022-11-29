import { model, Schema } from "mongoose";

const letterSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
  location: { type: String, required: true },
});

const Letter = model("Letter", letterSchema, "letters");

export default Letter;
