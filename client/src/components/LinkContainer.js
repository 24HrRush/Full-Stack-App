import { useState, useEffect } from 'react'
import Table from './Table';
import Form from './Form';

const LinkContainer = (props) => {
  const [favLinks, setFavLinks] = useState([])

  

  const handleRemove = (index) => {
    setFavLinks(prevLinks => prevLinks.filter((_, i) => i !== index))
  }

  const handleSubmit = (favLink) => {
    setFavLinks(prevLinks => [...prevLinks, favLink])
  }

  const fetchLinks = async () => {
    try {
      let response = await fetch('/links')
      console.log(response)
      let data = await response.json()
      console.log(data)
    } catch (error) {
      console.log(error)
    }
    
  }

  const postLink  = async () => {
    let testLink = {
      name: "Test",
      URL: "test.com"
    }
    try {
      let response = await fetch('/new', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(testLink)
      })
      console.log(response)
      let message = response.text()
      console.log(message)
    } catch (error) {
      
    }
  }
useEffect(() => {
  fetchLinks()
  postLink()
}, [])


  return (
    <div className="container">
      <h1>Submit Your Favorite Links!</h1>
      <p>Add a new url with a name and link to the table.</p>
      <Table linkData={favLinks} removeLink={handleRemove} />

      <br />

      <h3>Add New</h3>
      <Form handleSubmit={handleSubmit} />
    </div>
  )
}

export default LinkContainer
