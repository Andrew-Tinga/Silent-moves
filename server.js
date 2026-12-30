import express from "express";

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
        message: "Silent Moves backend is healthy"
    });
});

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Silent Moves backend running on port ${PORT}`);
});

