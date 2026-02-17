import express from "express";
import { createClient } from "redis";

const app = express();
app.use(express.json());
const client = createClient();

async function startServer() {
	try {
		await client.connect();
		console.log("Connected to redis");
		app.listen(3000, () => {
			console.log("Express server listening at 3000");
		});
	} catch (error) {
		console.log(error);
	}
}
startServer();

app.post("/submit", async(req, res) => {
	const { problem, uid, code, lang } = req.body;
	try {
		await client.lPush("submission", JSON.stringify({ problem, uid, code, lang }));
		res.json({
			message: "Submission received!",
		});
	} catch (error) {
        console.log(error)
        res.status(500).json({
            message:"Failed to store problem"
        })
    }
});
