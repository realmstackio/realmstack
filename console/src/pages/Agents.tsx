export default function Agents() {
  const agents = [
    { id: 1, name: 'Data Processor', type: 'Analytics', status: 'running', realm: 'Production' },
    { id: 2, name: 'API Gateway', type: 'Network', status: 'running', realm: 'Production' },
    { id: 3, name: 'ML Trainer', type: 'AI/ML', status: 'idle', realm: 'Development' },
    { id: 4, name: 'Log Aggregator', type: 'Monitoring', status: 'running', realm: 'Personal Workspace' },
    { id: 5, name: 'Security Scanner', type: 'Security', status: 'stopped', realm: 'Testing' },
  ]

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agents</h1>
          <p className="text-gray-600 mt-2">Manage and deploy AI agents</p>
        </div>
        <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all shadow-sm">
          + Deploy Agent
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent) => (
          <div key={agent.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">🤖</span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
                  <p className="text-sm text-gray-500">{agent.type}</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                agent.status === 'running'
                  ? 'bg-green-100 text-green-800'
                  : agent.status === 'idle'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {agent.status}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Realm:</span>
                <span className="text-gray-900 font-medium">{agent.realm}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Agent ID:</span>
                <span className="text-gray-900 font-mono text-xs">agent-{agent.id}</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 px-3 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors">
                View Details
              </button>
              <button className="px-3 py-2 bg-gray-50 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors">
                ⚙️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}