const pool = require("./pool")

function sorter(res, array) {
  console.log(res)
  if (Array.isArray(res)) {
    for (let name of res) {
      if (array[array.indexOf(name.game_id)] == name) {
      } else {
        array.push(name.game_id)
      }
    }
  } else {
    if (array[array.indexOf(res)] == res) {
    } else {
      array.push(res)
    }
  }
}

async function GetGame(name, array) {
  if (Array.isArray(name)) {
    for (let element of name) {
      const { rows } = await pool.query(
        "SELECT id from games WHERE game = $1",
        [String(element)]
      )
      sorter(rows[0].id, array)
    }
  } else if (name) {
    const { rows } = await pool.query("SELECT id from games WHERE game = $1", [
      String(name),
    ])
    sorter(rows[0].id, array)
  }
}

async function GetPublishers(name, array) {
  if (Array.isArray(name)) {
    for (let element of name) {
      const { rows } = await pool.query(
        "SELECT game_id from publisher WHERE publisher = $1",
        [String(element)]
      )
      sorter(rows[0].game_id, array)
    }
  } else if (name) {
    const { rows } = await pool.query(
      "SELECT game_id from publisher WHERE publisher = $1",
      [String(name)]
    )
    sorter(rows, array)
  }
}
async function GetGenres(name, array) {
  if (Array.isArray(name)) {
    for (let element of name) {
      const { rows } = await pool.query(
        "SELECT game_id from genres WHERE genre = $1",
        [String(element)]
      )
      sorter(rows[0].game_id, array)
    }
  } else if (name) {
    const { rows } = await pool.query(
      "SELECT game_id from genres WHERE genre = $1",
      [String(name)]
    )
    sorter(rows[0].game_id, array)
  }
}

async function GetGamesOnId(ids) {
  const arr = []
  for (let id of ids) {
    console.log(id)
    const { rows } = await pool.query(
      "SELECT  game , gamemode , year , publisher , genre FROM games JOIN publisher ON games.id = publisher.game_id JOIN genres ON games.id = genres.game_id WHERE genres.game_id = $1",
      [id.game_id]
    )
    arr.push(rows)
  }
  return arr
}

async function GetTypes() {
  const genres = await pool.query("SELECT genre FROM genres GROUP BY genre")
  const games = await pool.query("SELECT game FROM games ")
  const publishers = await pool.query(
    "SELECT publisher FROM publisher GROUP BY publisher"
  )

  return [genres.rows, games.rows, publishers.rows]
}

async function GetCategory(name) {
  const games = await pool.query(
    "SELECT game_id FROM categories WHERE name = $1",
    [name]
  )
  return games.rows
}

async function GetAllCategories() {
  const names = await pool.query("SELECT name FROM categories GROUP BY name")
  return names.rows
}

async function GetGamesOnParameters(params) {
  console.log(params)
  array = []
  await GetGame(params["game"], array)
  await GetGenres(params["genre"], array)
  await GetPublishers(params["publisher"], array)
  for (let element of array) {
    await pool.query("INSERT INTO categories (name,game_id) VALUES ($1,$2)", [
      params.title,
      element,
    ])
  }
}

async function CreateGame(genre, gamemode, publisher, name, year) {
  await pool.query("INSERT INTO games (game,gamemode,year) VALUES ($1,$2,$3)", [
    name,
    gamemode,
    year,
  ])
  const id = await pool.query("SELECT id FROM games WHERE game = $1", [
    String(name),
  ])
  await pool.query("INSERT INTO publisher (publisher,game_id) VALUES ($1,$2)", [
    publisher,
    id.rows[0].id,
  ])
  await pool.query("INSERT INTO genres (genre,game_id) VALUES ($1,$2)", [
    genre,
    id.rows[0].id,
  ])
}

async function GetAllGames() {
  const { rows } = await pool.query(
    "SELECT  game , gamemode , year , publisher , genre FROM games JOIN publisher ON games.id = publisher.game_id JOIN genres ON games.id = genres.game_id "
  )
  return rows
}

async function GetGameOnName(name) {
  const { rows } = await pool.query(
    "SELECT  games.id , game , gamemode , year , publisher , genre FROM games JOIN publisher ON games.id = publisher.game_id JOIN genres ON games.id = genres.game_id WHERE game = $1 ",
    [name]
  )
  return rows
}

async function UpdateGame(genre, gamemode, publisher, name, year, id) {
  console.log(genre, gamemode, publisher, name, year, id)
  await pool.query(
    "UPDATE games SET game = $1, gamemode = $2, year = $3 WHERE id = $4",
    [name, gamemode, year, id]
  )
  await pool.query("UPDATE publisher SET publisher = $1 WHERE game_id = $2", [
    publisher,
    id,
  ])
  await pool.query("UPDATE genres SET genre = $1 WHERE game_id = $2", [
    genre,
    id,
  ])
}

async function DeleteGame(name) {
  const id = await pool.query("SELECT id from games WHERE game = $1", [name])
  await pool.query("DELETE FROM publisher WHERE game_id = $1 ", [id.rows[0].id])
  await pool.query("DELETE FROM genres WHERE game_id = $1 ", [id.rows[0].id])
  await pool.query("DELETE FROM games WHERE id = $1 ", [id.rows[0].id])
}

async function GetParams(ids) {
  let result = []
  for (let id of ids) {
    let a = await pool.query("SELECT game from games WHERE id = $1 ", [
      id.game_id,
    ])
    let b = await pool.query("SELECT genre FROM genres WHERE game_id = $1 ", [
      id.game_id,
    ])
    let c = await pool.query(
      "SELECT publisher FROM publisher WHERE game_id = $1 ",
      [id.game_id]
    )
    result.push(a.rows[0].game, b.rows[0].genre, c.rows[0].publisher)
  }
  ///get name
  return result
}

async function UpdateGamesOnParameters(params) {
  console.log(params)
  await pool.query("DELETE FROM categories WHERE name = $1", [
    params.categoryname,
  ])
  array = []
  await GetGame(params["game"], array)
  await GetGenres(params["genre"], array)
  await GetPublishers(params["publisher"], array)
  for (let element of array) {
    await pool.query("INSERT INTO categories (name,game_id) VALUES ($1,$2)", [
      params.title,
      element,
    ])
  }
}

async function DeleteCategory(name) {
  await pool.query("DELETE FROM categories WHERE name = $1", [name])
}

module.exports = {
  GetGamesOnId,
  GetTypes,
  GetGamesOnParameters,
  GetAllCategories,
  CreateGame,
  GetCategory,
  GetAllGames,
  GetGameOnName,
  UpdateGame,
  DeleteGame,
  GetParams,
  UpdateGamesOnParameters,
  DeleteCategory,
}
