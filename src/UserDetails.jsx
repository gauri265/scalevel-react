import { useState } from 'react'

function UserDetails({ onBack }) {
  // Store what the user types in the form
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  // Store the submitted data so we can show it in a card
  const [submittedData, setSubmittedData] = useState(null)

  // Runs when the Submit button is clicked
  function handleSubmit(event) {
    event.preventDefault() // Stops the page from refreshing
    setSubmittedData({
      name: name,
      email: email,
      phone: phone,
    })
  }

  // Runs when the Cancel button is clicked
  function handleCancel() {
    setName('')
    setEmail('')
    setPhone('')
    setSubmittedData(null)
    onBack() // Go back to the Home page
  }

  // Runs when the user wants to fill the form again
  function handleFillAgain() {
    setName('')
    setEmail('')
    setPhone('')
    setSubmittedData(null)
  }

  return (
    <div>
      {submittedData ? (
        // Card shown after the form is submitted
        <div>
          <h2>User Details</h2>
          <p>
            <strong>Name:</strong> {submittedData.name}
          </p>
          <p>
            <strong>Email:</strong> {submittedData.email}
          </p>
          <p>
            <strong>Phone:</strong> {submittedData.phone}
          </p>

          <div>
            <button type="button" onClick={handleFillAgain}>
              Fill Again
            </button>
            <button type="button" onClick={onBack}>
              Back to Home
            </button>
          </div>
        </div>
      ) : (
        // Basic form
        <form onSubmit={handleSubmit}>
          <h2>User Details Form</h2>

          <div>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              type="tel"
              placeholder="Enter your phone number"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </div>

          <div>
            <button type="submit">Submit</button>
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export default UserDetails