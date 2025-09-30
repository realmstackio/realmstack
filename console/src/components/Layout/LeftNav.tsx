import { NavLink } from 'react-router-dom'

const navigation = [
  { name: 'Dashboard', href: '/', icon: '📊' },
  { name: 'Realms', href: '/realms', icon: '🏰' },
  { name: 'Agents', href: '/agents', icon: '🤖' },
  { name: 'Registry', href: '/registry', icon: '📦' },
  { name: 'Settings', href: '/settings', icon: '⚙️' },
]

export default function LeftNav() {
  return (
    <nav className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 border-l-4 border-indigo-600 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="mt-auto p-4 border-t border-gray-200">
        <div className="mb-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
            Recent Realms
          </h3>
          <div className="space-y-1">
            <div className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
              <div className="flex items-center justify-between">
                <span className="truncate">Personal Workspace</span>
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              </div>
            </div>
            <div className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
              <div className="flex items-center justify-between">
                <span className="truncate">Development</span>
                <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
              </div>
            </div>
            <div className="px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
              <div className="flex items-center justify-between">
                <span className="truncate">Production</span>
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-3 py-2 text-xs text-gray-400 text-center border-t pt-4">
          RealmStack v0.0.1
        </div>
      </div>
    </nav>
  )
}