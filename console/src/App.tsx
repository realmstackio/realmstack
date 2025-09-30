import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard'
import Realms from './pages/Realms'
import Agents from './pages/Agents'
import Registry from './pages/Registry'
import Settings from './pages/Settings'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/realms" element={<Realms />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/registry" element={<Registry />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Layout>
  )
}

export default App