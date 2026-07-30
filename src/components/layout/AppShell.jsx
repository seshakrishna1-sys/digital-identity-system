import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

function AppShell() {
  return <div className="app-shell"><a className="skip-link" href="#main-content">Skip to content</a><Sidebar /><div className="app-content"><Topbar /><main className="page-content" id="main-content"><Outlet /></main></div></div>
}

export default AppShell
