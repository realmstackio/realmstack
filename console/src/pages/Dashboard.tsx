export default function Dashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to RealmStack Console</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">🏰</span>
            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">Active</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">4</div>
          <div className="text-sm text-gray-600">Active Realms</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">🤖</span>
            <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full">Running</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">12</div>
          <div className="text-sm text-gray-600">Deployed Agents</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">📦</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">28</div>
          <div className="text-sm text-gray-600">Registry Items</div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl">⚡</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">99.9%</div>
          <div className="text-sm text-gray-600">System Uptime</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-sm">
              <span className="text-green-500">●</span>
              <span className="text-gray-600">Agent deployed to Production realm</span>
              <span className="text-gray-400 ml-auto">2m ago</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <span className="text-blue-500">●</span>
              <span className="text-gray-600">New realm "Development" created</span>
              <span className="text-gray-400 ml-auto">15m ago</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <span className="text-yellow-500">●</span>
              <span className="text-gray-600">Registry updated with new components</span>
              <span className="text-gray-400 ml-auto">1h ago</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">System Health</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">CPU Usage</span>
                <span className="text-gray-900 font-medium">42%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '42%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Memory Usage</span>
                <span className="text-gray-900 font-medium">68%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '68%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Storage</span>
                <span className="text-gray-900 font-medium">31%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '31%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}