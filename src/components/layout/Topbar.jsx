import { Link } from 'react-router-dom'

function Topbar() {
  return <header className="topbar"><span className="topbar__status"><i /> Identity workspace</span><Link to="/upload" className="topbar__action">+ Add document</Link></header>
}

export default Topbar
