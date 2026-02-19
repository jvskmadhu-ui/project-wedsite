import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoos from "mongodb";
import userRoute from "./routes/user.route.js";
import gigRoute from "./routes/gig.route.js";
import reviewRoute from "./routes/review.route.js";
import massageRoute from "./routes/massage.route.js";
import oderRoute from "./routes/oder.route.js";
import auterroute from "./routes/oder.route.js";


const app = express();

console.listen(3000, () => {
  console.log("Backend server is running on port 3000");
}
);

const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://jvskmadhu_db_user:<CamuHB9e2WrshE43>@cluster0.yngx8vh.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);


dotenv.config();
app.use(cors());
app.use(express.json());
{
  console.error("Error starting the server:", error);
}

app.use("/api/auth", auterroute);
app.use("/api/users", userRoute);
app.use("/api/gigs", gigRoute);
app.use("/api/reviews", reviewRoute);
app.use("/api/massages", massageRoute);
app.use("/api/oders", oderRoute);
app.listen(3000, () => {
  console.log("Backend server is running on port 3000");
});



