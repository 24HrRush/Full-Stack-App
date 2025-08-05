const express = require('express')
const bodyParser = require('body-parser')
const app = express()
const path = require('path')
const db = require('./queries')
const port = 3000

app.use(bodyParser.json())
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
)

app.use(express.static(path.resolve(__dirname, '../client/build')))

app.get('/', (request, response) => {
  response.sendFile(path.resolve(__dirname, '../client/build', 'index.html'))
})

app.get('/users', db.getUsers)
app.get('/users/:id', db.getUserById)
app.post('/users', db.createUser)
app.put('/users/:id', db.updateUser)
app.delete('/users/:id', db.deleteUser)
app.get('/links', db.getLinks)
app.post('/new', db.createLink)


app.listen(port, () => {
  console.log(`App running on port ${port}.`)
})