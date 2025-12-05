import mongoose, { Schema, Document } from "mongoose";
const studentSchema = new Schema({
    fullName: { type: String, required: true },
    email: { type: String },
    age: { type: Number },
    class: { type: String },
});
export const mongoosemoudle = mongoose.model("newdatabase", studentSchema);
//# sourceMappingURL=student.js.map