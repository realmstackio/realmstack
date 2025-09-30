export default function Registry() {
  const components = [
    { id: 1, name: 'Text Generation Model', version: '2.1.0', type: 'AI Model', downloads: 1234 },
    { id: 2, name: 'Image Recognition', version: '1.5.2', type: 'AI Model', downloads: 892 },
    { id: 3, name: 'Data Pipeline', version: '3.0.0', type: 'Workflow', downloads: 567 },
    { id: 4, name: 'Auth Service', version: '1.2.3', type: 'Service', downloads: 2341 },
    { id: 5, name: 'Vector Database', version: '4.0.1', type: 'Database', downloads: 445 },
    { id: 6, name: 'API Gateway', version: '2.3.4', type: 'Service', downloads: 789 },
  ]

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Registry</h1>
          <p className="text-gray-600 mt-2">Browse and manage components</p>
        </div>
        <div className="flex space-x-3">
          <input
            type="search"
            placeholder="Search components..."
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all shadow-sm">
            + Publish
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {components.map((component) => (
          <div key={component.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <span className="text-2xl">📦</span>
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                {component.type}
              </span>
            </div>

            <h3 className="text-lg font-semibold text-gray-900 mb-1">{component.name}</h3>
            <p className="text-sm text-gray-500 mb-4">Version {component.version}</p>

            <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
              <span>📥 {component.downloads.toLocaleString()} downloads</span>
            </div>

            <button className="w-full px-3 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors">
              Install
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}