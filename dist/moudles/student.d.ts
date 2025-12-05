import mongoose, { Document } from "mongoose";
interface scaemanew extends Document {
    firstName: string;
    email: string;
    age: number;
    class: string;
}
export declare const mongoosemoudle: mongoose.Model<scaemanew, {}, {}, {}, mongoose.Document<unknown, {}, scaemanew, {}, {}> & scaemanew & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
export {};
//# sourceMappingURL=student.d.ts.map