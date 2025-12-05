import mongoose , {Schema , Document} from "mongoose";


interface scaemanew extends Document{
    firstName:string,
    email:string,
    age:number,
    class:string
}


const studentSchema = new Schema({
  fullName: { type: String, required: true },
  email: { type: String },
  age: { type: Number },
  class: { type: String },
});



export const mongoosemoudle = mongoose.model<scaemanew>("newdatabase",studentSchema);