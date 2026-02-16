import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const MODAL_KEY = process.env.MODAL_KEY;
const NVIDIA_KEY = process.env.NVIDIA_KEY;

app.post("/v1/chat/completions", async (req, res) => {
  try {
    const model = req.body.model || "";

    let url = "";
    let key = "";

    if (model.toLowerCase().includes("kimi")) {
      url = "https://integrate.api.nvidia.com/v1/chat/completions";
      key = NVIDIA_KEY;
    } else {
      url = "https://api.us-west-2.modal.direct/v1/chat/completions";
      key = MODAL_KEY;
    }

    const r = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${key}`
      },
      body: JSON.stringify(req.body)
    });

    const text = await r.text();
    res.status(r.status).send(text);

  } catch (e) {
    res.status(500).send(e.toString());
  }
});

app.listen(10000, () => console.log("proxy running"));
