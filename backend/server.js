/* eslint-env node */
/* global process */
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors());
app.use(express.json());

mongoose
	.connect(process.env.DB_URL)
	.then(() => {
		console.log("Połączono z MongoDB za pomocą Mongoose");
	})
	.catch(err => {
		console.error(err);
	});

// definicja modelu newslettera
const subscriberSchema = new mongoose.Schema({
	email: { type: String, required: true, unique: true },
	createdAt: { type: Date, default: Date.now },
});

const Subscriber = mongoose.model("Subscriber", subscriberSchema);

// endpoint do zapisu
app.post("/api/subscribe", async (req, res) => {
	try {
		const { email } = req.body;
		if (!email) return res.status(400).json({ message: "Brak adresu e-mail" });

		const exists = await Subscriber.findOne({ email });
		if (exists) return res.status(409).json({ message: "E-mail już zapisany" });

		await Subscriber.create({ email });
		res.status(201).json({ message: "Zapisano pomyślnie!" });
	} catch (error) {
		console.error(error);
		res.status(500).json({ message: "Błąd serwera" });
	}
});

app.get("/", (req, res) => res.send("API działa"));

// start serwera
app.listen(PORT, () => console.log(`Server działa na porcie ${PORT}`));
