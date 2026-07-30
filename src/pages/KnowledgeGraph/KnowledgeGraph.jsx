import { useState } from 'react'
import GraphDetails from '../../components/graph/GraphDetails'
import KnowledgeGraphCanvas from '../../components/graph/KnowledgeGraphCanvas'
import PageHeader from '../../components/ui/PageHeader'
import graph from '../../services/mockKnowledgeGraph.json'

function KnowledgeGraph() {
  const [selectedId, setSelectedId] = useState('skill')
  const selectedNode = graph.nodes.find((node) => node.id === selectedId)
  return <div className="knowledge-graph-page"><PageHeader eyebrow="MODULE 03 · RELATIONSHIP ENGINE" title="See how your story connects." copy="Visualize how source evidence can lead to skills, applied projects, professional experience, and future direction." /><p className="prototype-note">Sample AI Output — this graph is a curated relationship example. Live relationship inference is a planned AI enhancement.</p><section className="graph-workspace"><KnowledgeGraphCanvas graph={graph} selectedId={selectedId} onSelect={setSelectedId} /><GraphDetails node={selectedNode} graph={graph} /></section><section className="graph-path panel"><p className="eyebrow">CONNECTED PATH</p><div><span>Certification</span><i>→</i><span>Skill</span><i>→</i><span>Project</span><i>→</i><span>Internship</span><i>→</i><span>Career Goal</span></div></section></div>
}

export default KnowledgeGraph
