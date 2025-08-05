import { useState } from 'react'

const Form = (props) => {
  const [formData, setFormData] = useState({
    name: '',
    URL: ''
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const onFormSubmit = (event) => {
    // to prevent page reload on form submit
    event.preventDefault()

    props.handleSubmit(formData)
    setFormData({ name: '', URL: '' })
  }

  return (
    <form onSubmit={onFormSubmit}>
      <label htmlFor="name">Name:</label>
      <input
        type="text"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      
      <label htmlFor="URL">URL:</label>
      <input
        type="url"
        id="URL"
        name="URL"
        value={formData.URL}
        onChange={handleChange}
        required
      />
      
      <button type="submit">Submit</button>
    </form>
  )
}

export default Form
