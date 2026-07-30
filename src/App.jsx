import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import Dashboard from './pages/Dashboard/Dashboard'
import SmartSearch from './pages/SmartSearch/SmartSearch'
import UploadDocuments from './pages/UploadDocuments/UploadDocuments'
import AICategorization from './pages/AICategorization/AICategorization'
import JourneyTimeline from './pages/JourneyTimeline/JourneyTimeline'
import KnowledgeGraph from './pages/KnowledgeGraph/KnowledgeGraph'
import DocumentLibrary from './pages/DocumentLibrary/DocumentLibrary'
import DocumentDetails from './pages/DocumentDetails/DocumentDetails'

function App() {
  return <Routes><Route element={<AppShell />}><Route index element={<Dashboard />} /><Route path="upload" element={<UploadDocuments />} /><Route path="library" element={<DocumentLibrary />} /><Route path="documents/:id" element={<DocumentDetails />} /><Route path="categorization" element={<AICategorization />} /><Route path="relationships" element={<KnowledgeGraph />} /><Route path="timeline" element={<JourneyTimeline />} /><Route path="search" element={<SmartSearch />} /><Route path="*" element={<Navigate to="/" replace />} /></Route></Routes>
}

export default App
