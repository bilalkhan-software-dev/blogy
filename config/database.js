import mongoose from "mongoose";

class Database {
  constructor() {
    this.connection = null;
  }

  async connect(url) {
    try {
      await mongoose.connect(url);
      this.connection = mongoose.connection;
      console.log("✅ MongoDB Connected Successfully");

      // Event listeners
      this.connection.on("error", (error) => {
        console.error("❌ MongoDB Connection Error:", error);
      });

      this.connection.on("disconnected", () => {
        console.log("⚠️ MongoDB Disconnected");
      });

      return this.connection;
    } catch (error) {
      console.error("❌ MongoDB Connection Failed:", error);
      throw error;
    }
  }

  async disconnect() {
    if (this.connection) {
      await mongoose.disconnect();
      console.log("🔻 MongoDB Connection Closed");
    }
  }
  
  getConnection() {
    return this.connection;
  }

}

const database = new Database();

export default database;
