const { Router } = require("express")
const gameController = require("../controllers/gameController.js")
const gameRouter = Router()

gameRouter.get("/", gameController.AllCategoriesGet)
gameRouter.get("/new/category", gameController.CreateCategoryGet)
gameRouter.post("/new/category", gameController.CreateCategoryPost)
gameRouter.get("/new/game", gameController.CreateGameGet)
gameRouter.post("/new/game", gameController.CreateGamePost)
gameRouter.get("/category/:name", gameController.DisplayGameGet)
gameRouter.get("/games", gameController.AllGamesGet)
gameRouter.get("/update/game/:name", gameController.UpdateGameGet)
gameRouter.post("/update/game", gameController.UpdateGamePost)
gameRouter.post("/delete/:name", gameController.DeleteGamePost)
gameRouter.get("/update/category/:name", gameController.UpdateCategoryGet)
gameRouter.post("/update/category", gameController.UpdateCategoryPost)
gameRouter.post("/delete/category/:name", gameController.DeleteCategoryPost)

module.exports = gameRouter
