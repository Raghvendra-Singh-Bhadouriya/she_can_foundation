import dotenv from "dotenv"
dotenv.config();
import express from "express";
import cors from "cors"
import ConnectDB from "./config/db.js";
import AuthRoute from "./routes/AuthRoutes.js"
import FormRoute from "./routes/FormRoute.js"


const PORT = process.env.PORT || 8080
const server = express();

const allowedOrigins = [
  'http://localhost:5173',
//   'https://task-manager-nine-sepia.vercel.app'
];



server.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  credentials: true
}));

server.use(express.json())

server.use("/", AuthRoute)
server.use("/", FormRoute)


server.listen(PORT, async (req, res) => {
    try {
        await ConnectDB();
        console.log("✅ Server is running on port", PORT)
    } catch (error) {
        console.log(`❌ Server failed to running: ${error.message}`)
    }
})