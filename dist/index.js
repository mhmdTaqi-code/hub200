import express from "express";
import mongoose from "mongoose";
import { mongoosemoudle } from "./moudles/student.js";
const app = express();
const port = 5000;
mongoose.connect("mongodb://localhost:27017/student").then(() => { console.log("connect mongoose!!"); });
app.get("/", (req, res) => {
    const mudle = new mongoosemoudle({ firstName: "new", age: 12 });
    mudle.save();
    res.send("Hello world");
});
app.listen(port, () => {
    console.log("running on port" + port);
});
//# sourceMappingURL=index.js.map