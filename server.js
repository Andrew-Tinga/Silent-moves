
import express from "express";
import {
    initializeApp,
    applicationDefault
} from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";

const firebaseApp = initializeApp({
    credential: applicationDefault()
});

const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

const app = express();
const PORT = 3000;

app.use(express.json());

// Backend welcome route
app.get("/", (req, res) => {
    res.json({
        app: "Silent Moves",
        status: "Backend running successfully!"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        message: "Silent Moves backend is healthy",
        firebaseAdmin: "initialized"
    });
});

app.listen(PORT, "127.0.0.1", () => {
    console.log("Silent Moves backend running on port " + PORT);
    console.log("Firebase Admin SDK connected.");
});

