import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Button from './components/Button'
import Input from './components/Input'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const handleIncrement = () => {
    setCount((current) => current + 1)
  }
  const handleNameChange = (event) => {
    setName(event.target.value)
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <Input
          type="text"
          placeholder="Type your name"
          value={name}
          onChange={handleNameChange}
        />
        <p className="input-preview">
          Hello, {name.trim() === '' ? 'friend' : name}!
        </p>
        <Button
          text={`count is ${count}`}
          type="button"
          onClick={handleIncrement}
        />
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
