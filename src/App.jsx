import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import DataList from './components/DataList';

function App() {
  const [count, setCount] = useState(0)

  return <DataList />;
}

export default App
