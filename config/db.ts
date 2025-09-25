import mongoose from "mongoose"
const url = "mongodb://127.0.0.1:27017/mydatabase"

export const dbConfig = async () => {
    await mongoose.connect(url).then(() => {
        console.log("DB Connected");
    })
}