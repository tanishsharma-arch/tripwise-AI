import { useState } from 'react'

function App() {
  const [travellers, setTravellers] = useState(1)

  return (
    <div>
      <p>Travellers: {travellers}</p>
      <button onClick={() => setTravellers(travellers + 1)}>Add one</button>
      <button onClick={() => setTravellers(Math.max(1, travellers - 1))}>
        Remove one
      </button>
    </div>
  )
}

export default App