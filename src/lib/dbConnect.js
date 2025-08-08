import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
   throw new Error(" Please define the MONGODB_URI environment variable.");
}

let cached = global.mongoose;

if (!cached) {
   cached = global.mongoose = { conn: null, promise: null };
}

async function dbConnect() {
   try {
      // Return cached connection if it exists
      if (cached.conn) {
         console.log("✅ Using existing MongoDB connection.");
         return cached.conn;
      }

      // Create new connection if not already connecting
      if (!cached.promise) {
         console.log("🔌 Connecting to MongoDB...");

         const options = {
            bufferCommands: false,
            serverSelectionTimeoutMS: 5000,
         };

         cached.promise = mongoose.connect(MONGODB_URI, options).then((mongoose) => {
            console.log("✅ MongoDB connection established successfully.");
            return mongoose;
         });
      } else {
         console.log("⏳ Waiting for existing MongoDB connection to complete...");
      }

      cached.conn = await cached.promise;

      return cached.conn;
   } catch (error) {
      console.error("❗ MongoDB connection failed:", error.message);
      cached.promise = null;
      throw error;
   }
}

export default dbConnect;




// meaning of "BufferCommand:false"
// Imagine you ask MongoDB to do something—say, save a user—before you’ve actually connected to it:

// With bufferCommands: true (the default), Mongoose will say, “Okay, I’ll remember this save request and run it later, as soon as the connection opens.”

// With bufferCommands: false, Mongoose instead says, “I’m not connected. I can’t save your user, and I’ll tell you that right now.”


// Meaning of "serverSelectionTimeoutMS: 5000"
// If connection is not open in 5000milisecnds then give up and throw error 