const Pool = require('pg').Pool
const pool = new Pool({
  user: 'me',
  host: 'localhost',
  database: 'favlinks',
  password: 'password',
  port: 5432,
})
const getUsers = (request, response) => {
  pool.query('SELECT * FROM users ORDER BY id ASC', (error, results) => {
    if (error) {
      throw error
    }
    response.status(200).json(results.rows)
  })
}

const getUserById = (request, response) => {
  const id = parseInt(request.params.id)

  pool.query('SELECT * FROM users WHERE id = $1', [id], (error, results) => {
    if (error) {
      throw error
    }
    response.status(200).json(results.rows)
  })
}

const createUser = (request, response) => {
  const { name, email } = request.body

  pool.query('INSERT INTO users (name, email) VALUES ($1, $2)', [name, email], (error, results) => {
    if (error) {
      throw error
    }
    response.status(201).send(`User added with ID: ${results.insertId}`)
  })
}

const updateUser = (request, response) => {
  const id = parseInt(request.params.id)
  const { name, email } = request.body

  pool.query(
    'UPDATE users SET name = $1, email = $2 WHERE id = $3',
    [name, email, id],
    (error, results) => {
      if (error) {
        throw error
      }
      response.status(200).send(`User modified with ID: ${id}`)
    }
  )
}

const deleteUser = (request, response) => {
  const id = parseInt(request.params.id)

  pool.query('DELETE FROM users WHERE id = $1', [id], (error, results) => {
    if (error) {
      throw error
    }
    response.status(200).send(`User deleted with ID: ${id}`)
  })
}

const getLinks = (req, res) => {
  pool.query('SELECT * FROM links ORDER BY id ASC', (error, results)=>{
    if(error){
      console.error('Error fetching links:', error);
      return res.status(500).json({ error: 'Internal server error' });
    }
    res.status(200).json(results.rows)
  })
  }

  const createLink = (request, response) => {
    const name = request.body.name
    const URL = request.body.URL

    pool.query('INSERT INTO links (name, URL) VALUES ($1, $2) RETURNING id', [name, URL], (error, results)=>{
      if(error){
        console.error('Error creating link:', error);
        return response.status(500).json({ error: 'Internal server error' });
      }
      response.status(201).send(`Link added with ID: ${results.rows[0].id}`)
    })

  }


module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getLinks,
  createLink
}



