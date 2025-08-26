const { Client } = require("pg")
require("dotenv").config()

const SQLGAMES = `
CREATE TABLE IF NOT EXISTS games (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR ( 255 ),
  gamemode VARCHAR ( 255 ),
  year INTEGER
);

INSERT INTO games (name,gamemode,year) 
VALUES
  ('Hollow Knight', 'singleplayer' , 2017 );
`
const SQLPUBLISHER = `
CREATE TABLE IF NOT EXISTS publisher (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR ( 255 ),
  game_id INTEGER REFERENCES games (id)
  
);

INSERT INTO publisher (name,game_id) 
VALUES
  ('Team Cherry', 1);
`

const SQLGENRES = `
CREATE TABLE IF NOT EXISTS genres (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name VARCHAR ( 255 ),
    game_id INTEGER REFERENCES games (id)
  
);

INSERT INTO genres (name,game_id) 
VALUES
  ('Metroidvania', 1),
  ('Platforming', 1);
`

async function main() {
  console.log("seeding...")
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  })
  await client.connect()
  await client.query(SQLGAMES)
  await client.query(SQLGENRES)
  await client.query(SQLPUBLISHER)
  await client.end()
  console.log("done")
}

main()
