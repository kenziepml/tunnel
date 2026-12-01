const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "kenz_verify_wa_2026";

export default function handler(req, res) {
  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      return res.status(200).send(challenge);
    }
    return res.status(403).send("Verification failed");
  }

  if (req.method === "POST") {
    console.log("Incoming webhook:", JSON.stringify(req.body));
    return res.status(200).json({ status: "received" });
  }

  return res.status(405).send("Method Not Allowed");
}
