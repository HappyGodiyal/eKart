import mongoose from "mongoose";

const DBConnect = async () => {

    try {
        await mongoose.connect(`${process.env.MONGO_URI}/ekart`)
        console.log("DB Connected Sucessfully")
    } catch (err) {
        console.log('MongoDB Connection Failed:' , err)
    }
}

export default DBConnect;