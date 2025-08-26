const express = require("express")
const gameRouter = require("./routes/gameRouter")
app = express()

app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }))
app.use("/", gameRouter)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Express app listening on port ${PORT}!`))
