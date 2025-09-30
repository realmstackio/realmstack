export default function Realms() {
  const realms = [
    { id: 1, name: 'Personal Workspace', status: 'active', agents: 3, created: '2024-01-15' },
    { id: 2, name: 'Development', status: 'active', agents: 5, created: '2024-01-20' },
    { id: 3, name: 'Production', status: 'active', agents: 8, created: '2024-01-10' },
    { id: 4, name: 'Testing', status: 'inactive', agents: 2, created: '2024-02-01' },
  ]

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Realms</h1>
          <p className="text-gray-600 mt-2">Manage your sovereign AI realms</p>
        </div>
        <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all shadow-sm">
          + Create Realm
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Agents
                </th>
                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {realms.map((realm) => (
                <tr key={realm.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">🏰</span>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{realm.name}</div>
                        <div className="text-xs text-gray-500">ID: realm-{realm.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      realm.status === 'active'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {realm.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {realm.agents} agents
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {realm.created}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <button className="text-indigo-600 hover:text-indigo-900 mr-4">View</button>
                    <button className="text-gray-600 hover:text-gray-900">Settings</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}