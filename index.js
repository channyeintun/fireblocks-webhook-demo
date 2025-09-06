const crypto = require("crypto")
const express = require("express")
const bodyParser = require("body-parser")

const port = 3005

const publicKey = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAw+fZuC+0vDYTf8fYnCN6
71iHg98lPHBmafmqZqb+TUexn9sH6qNIBZ5SgYFxFK6dYXIuJ5uoORzihREvZVZP
8DphdeKOMUrMr6b+Cchb2qS8qz8WS7xtyLU9GnBn6M5mWfjkjQr1jbilH15Zvcpz
ECC8aPUAy2EbHpnr10if2IHkIAWLYD+0khpCjpWtsfuX+LxqzlqQVW9xc6z7tshK
eCSEa6Oh8+ia7Zlu0b+2xmy2Arb6xGl+s+Rnof4lsq9tZS6f03huc+XVTmd6H2We
WxFMfGyDCX2akEg2aAvx7231/6S0vBFGiX0C+3GbXlieHDplLGoODHUt5hxbPJnK
IwIDAQAB
-----END PUBLIC KEY-----`.replace(/\\n/g, "\n")

const app = express()

app.use(bodyParser.json())

app.post("/webhook", (req, res) => {
  const message = JSON.stringify(req.body)
  console.log(message)
  const signature = req.header("Fireblocks-Signature")
  console.log(signature)
  const verifier = crypto.createVerify("RSA-SHA512")
  verifier.write(message)
  verifier.end()

  const isVerified = verifier.verify(publicKey, signature, "base64")
  console.log("Verified:", isVerified)

  res.send("ok")
})

app.listen(port, () => {
  console.log(`Webhook running at http://localhost:${port}`)
})