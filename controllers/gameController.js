const db = require("../db/queries")

async function AllCategoriesGet(req, res) {
  const categories = await db.GetAllCategories()
  console.log(categories)
  res.render("index", { categories: categories })
}

async function CreateCategoryGet(req, res) {
  const types = await db.GetTypes()
  res.render("createCategory", { types: types })
}

async function CreateCategoryPost(req, res) {
  const { genre, game, publisher, title } = req.body
  await db.GetGamesOnParameters({
    genre,
    game,
    publisher,
    title,
  })
  res.redirect("/")
}

async function CreateGameGet(req, res) {
  const types = await db.GetTypes()
  res.render("createGame", { types: types })
}

async function CreateGamePost(req, res) {
  const { genre, gamemode, publisher, name, year } = req.body
  await db.CreateGame(genre, gamemode, publisher, name, year)
  res.redirect("/")
}

async function DisplayGameGet(req, res) {
  const { name } = req.params
  const ids = await db.GetCategory(name)
  const games = await db.GetGamesOnId(ids)

  res.render("game", { games: games })
}
async function AllGamesGet(req, res) {
  const games = await db.GetAllGames()
  res.render("allGames", { games: games })
}

async function UpdateGameGet(req, res) {
  const { name } = req.params
  const game = await db.GetGameOnName(name)

  res.render("updateGame", { game: game[0] })
}

async function UpdateGamePost(req, res) {
  const { genre, gamemode, publisher, name, year, id } = req.body
  await db.UpdateGame(genre, gamemode, publisher, name, year, id)
  res.redirect("/")
}

async function DeleteGamePost(req, res) {
  const { name } = req.params
  await db.DeleteGame(name)
  res.redirect("/")
}

async function UpdateCategoryGet(req, res) {
  const { name } = req.params
  const ids = await db.GetCategory(name)
  const params = await db.GetParams(ids)
  const types = await db.GetTypes()
  res.render("updateCategory", { types: types, checks: params, title: name })
}

async function UpdateCategoryPost(req, res) {
  const { genre, game, publisher, title, categoryname } = req.body
  await db.UpdateGamesOnParameters({
    genre,
    game,
    publisher,
    title,
    categoryname,
  })
  res.redirect("/")
}

async function DeleteCategoryPost(req, res) {
  const { name } = req.params
  await db.DeleteCategory(name)
  res.redirect("/")
}

module.exports = {
  AllCategoriesGet,
  CreateCategoryGet,
  CreateCategoryPost,
  CreateGameGet,
  CreateGamePost,
  DisplayGameGet,
  AllGamesGet,
  UpdateGameGet,
  UpdateGamePost,
  DeleteGamePost,
  UpdateCategoryGet,
  UpdateCategoryPost,
  DeleteCategoryPost,
}
