/*app.ts*/
import express, { type Express } from 'express'
import mysql from 'mysql2/promise'

const PORT: number = parseInt(process.env.PORT || '8080')
const app: Express = express()

// Create a MySQL connection pool
const pool = mysql.createPool({
	host: 'localhost',
	user: 'user',
	password: 'password',
	database: 'telemetry',
	waitForConnections: true,
	connectionLimit: 10,
	queueLimit: 0
})

// Function to create the table if it does not exist
async function ensureTableExists() {
	await pool.query(`
        CREATE TABLE IF NOT EXISTS dice_rolls (
            id INT AUTO_INCREMENT PRIMARY KEY,
            result INT NOT NULL,
            rolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `)
}

async function getRandomNumber(min: number, max: number) {
	let result = Math.floor(Math.random() * (max - min + 1) + min)
	// Save the result to MySQL
	await pool.query('INSERT INTO dice_rolls (result) VALUES (?)', [result])
	return result
}

app.get('/rolldice', async (req, res) => {
	const number = await getRandomNumber(1, 6)
	res.send(number.toString())
})

// Ensure the table exists before starting the server
ensureTableExists()
	.then(() => {
		app.listen(PORT, () => {
			console.log(`Listening for requests on http://localhost:${PORT}`)
		})
	})
	.catch(err => {
		console.error('Error creating table:', err)
	})
