import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI as string;

console.log("ENV:", process.env.MONGO_URI ? "TOPILDI" : "TOPILMADI");

const globalsForMongoose = global as unknown as {
  mongooseConn?: typeof mongoose;
};

export const connectDB = async () => {
  if (!MONGO_URI) {
    throw new Error("Uri da xatolik");
    console.log("ENV:", !!process.env.MONGO_URI);
  }

  if (!globalsForMongoose.mongooseConn) {
    globalsForMongoose.mongooseConn = await mongoose
      .connect(MONGO_URI)
      .catch((error) => {
        globalsForMongoose.mongooseConn = undefined;
        throw error;
      });
  }

  return globalsForMongoose.mongooseConn;
};
