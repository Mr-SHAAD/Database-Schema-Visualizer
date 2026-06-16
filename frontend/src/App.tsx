import { useCallback, useState } from 'react'
import ReactFlow, {
  Background,
  Controls,
  addEdge,
  useNodesState,
  useEdgesState,
  type Connection,
  type Edge,
  type Node,
} from 'reactflow'
import 'reactflow/dist/style.css'
import TableNode from './TableNode'
import { parseSQL } from './sqlParser'

const nodeTypes = { tableNode: TableNode }
const initialNodes: Node[] = []
const initialEdges: Edge[] = []

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [nodeId, setNodeId] = useState(1)
  const [showSqlInput, setShowSqlInput] = useState(false)
  const [sqlText, setSqlText] = useState('')

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const addTable = () => {
    const tableName = prompt('Enter table name:')
    if (!tableName) return
    const newNode: Node = {
      id: nodeId.toString(),
      type: 'tableNode',
      position: { x: 350, y: 250 },
      data: { label: tableName, columns: [{ name: 'id', type: 'INT' }] },
    }
    setNodes((nds) => [...nds, newNode])
    setNodeId((id) => id + 1)
  }

  const handleAddColumn = (nodeId: string, newColumn: { name: string; type: string }) => {
    setNodes((nds) => nds.map((node) => node.id === nodeId ? {
      ...node, data: { ...node.data, columns: [...node.data.columns, newColumn] }
    } : node))
  }

  const handleDeleteColumn = (nodeId: string, columnIndex: number) => {
    setNodes((nds) => nds.map((node) => node.id === nodeId ? {
      ...node, data: {
        ...node.data,
        columns: node.data.columns.filter((_: any, i: number) => i !== columnIndex)
      }
    } : node))
  }

  const handleDeleteTable = (nodeId: string) => {
    setNodes((nds) => nds.filter((node) => node.id !== nodeId))
    setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId))
  }

  const handleRenameTable = (nodeId: string, newName: string) => {
    setNodes((nds) => nds.map((node) => node.id === nodeId ? {
      ...node, data: { ...node.data, label: newName }
    } : node))
  }

  const generateFromSQL = (text: string) => {
    const { tables, edges: parsedEdges } = parseSQL(text)
    const newNodes: Node[] = tables.map((table, i) => ({
      id: (nodeId + i).toString(),
      type: 'tableNode',
      position: { x: table.x, y: table.y },
      data: { label: table.name, columns: table.columns },
    }))
    const nameToId: Record<string, string> = {}
    tables.forEach((t, i) => { nameToId[t.name] = (nodeId + i).toString() })
    const newEdges: Edge[] = parsedEdges.map((e, i) => ({
      id: `e${nodeId + 1000 + i}`,
      source: nameToId[e.source],
      target: nameToId[e.target],
    }))
    setNodes((nds) => [...nds, ...newNodes])
    setEdges((eds) => [...eds, ...newEdges])
    setNodeId((id) => id + tables.length)
    setShowSqlInput(false)
    setSqlText('')
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => generateFromSQL(event.target?.result as string)
    reader.readAsText(file)
  }

  const exportSQL = () => {
    let sql = ''
    nodes.forEach((node) => {
      sql += `CREATE TABLE ${node.data.label} (\n`
      node.data.columns.forEach((col: any, i: number) => {
        sql += `  ${col.name} ${col.type}`
        if (i < node.data.columns.length - 1) sql += ','
        sql += '\n'
      })
      sql += ');\n\n'
    })
    const blob = new Blob([sql], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'schema.sql'
    a.click()
    URL.revokeObjectURL(url)
  }

  const clearCanvas = () => {
    if (confirm('Are you sure? All tables will be deleted.')) {
      setNodes([])
      setEdges([])
    }
  }

  const nodesWithHandlers = nodes.map((node) => ({
    ...node,
    data: {
      ...node.data,
      onAddColumn: (newColumn: { name: string; type: string }) =>
        handleAddColumn(node.id, newColumn),
      onDeleteColumn: (index: number) => handleDeleteColumn(node.id, index),
      onDeleteTable: () => handleDeleteTable(node.id),
      onRename: (newName: string) => handleRenameTable(node.id, newName),
    },
  }))

  const isEmpty = nodes.length === 0

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>

      {/* Left sidebar buttons — hamesha visible */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '5px',
        transform: 'translateY(-35%)',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}>
        <button onClick={addTable} style={btnStyle('#2563eb')}>+ Add Table</button>
        <button onClick={() => setShowSqlInput(true)} style={btnStyle('#16a34a')}>📥 Import SQL</button>
        {!isEmpty && (
          <>
            <button onClick={exportSQL} style={btnStyle('#7c3aed')}>📤 Export SQL</button>
            <button onClick={clearCanvas} style={btnStyle('#dc2626')}>🗑️ Clear</button>
          </>
        )}
      </div>

      {/* SQL Import Modal */}
      {showSqlInput && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            background: 'white', borderRadius: '12px', padding: '24px',
            width: '500px', boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
          }}>
            <h3 style={{ marginTop: 0, color: '#1e293b' }}>Import Database Schema</h3>
            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px' }}>
              Paste your <code>CREATE TABLE</code> SQL or upload a <code>.sql</code> file.
            </p>
            <textarea
              value={sqlText}
              onChange={(e) => setSqlText(e.target.value)}
              placeholder="CREATE TABLE users (...);"
              style={{
                width: '100%', height: '160px', fontFamily: 'monospace',
                fontSize: '12px', padding: '8px', border: '1px solid #e2e8f0',
                borderRadius: '6px', boxSizing: 'border-box',
              }}
            />
            <div style={{ margin: '12px 0', textAlign: 'center', color: '#94a3b8', fontSize: '12px' }}>
              — OR —
            </div>
            <label style={{
              display: 'block', textAlign: 'center', padding: '10px',
              border: '2px dashed #cbd5e1', borderRadius: '8px',
              cursor: 'pointer', fontSize: '13px', color: '#475569', marginBottom: '16px',
            }}>
              📁 Upload .sql file
              <input type="file" accept=".sql,.txt" onChange={handleFileUpload} style={{ display: 'none' }} />
            </label>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => { setShowSqlInput(false); setSqlText('') }}
                style={{
                  padding: '8px 16px', background: '#f1f5f9',
                  border: 'none', borderRadius: '6px', cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => generateFromSQL(sqlText)}
                disabled={!sqlText.trim()}
                style={{
                  padding: '8px 16px',
                  background: sqlText.trim() ? '#2563eb' : '#cbd5e1',
                  color: 'white', border: 'none', borderRadius: '6px',
                  cursor: sqlText.trim() ? 'pointer' : 'not-allowed', fontWeight: 600,
                }}
              >
                Generate Diagram
              </button>
            </div>
          </div>
        </div>
      )}

      {/* React Flow Canvas */}
      <ReactFlow
        nodes={nodesWithHandlers}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        proOptions={{ hideAttribution: true }}
        fitView
      >
        <Background color="#94a3b8" gap={20} size={1} />
        <Controls />
      </ReactFlow>

      {/* Empty state — center welcome */}
      {isEmpty && !showSqlInput && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '40%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
          zIndex: 5,
          width: '420px',
          pointerEvents: 'none',
        }}>
          <div style={{ fontSize: '52px', marginBottom: '16px' }}>🗂️</div>
          <h2 style={{ fontSize: '24px', color: '#1e293b', marginBottom: '8px', fontWeight: 700 }}>
            Visualize Your Database Schema
          </h2>
          <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '24px', lineHeight: '1.6' }}>
            Import your SQL schema or upload a <code>.sql</code> file exported from your database to instantly generate an interactive ER diagram.
          </p>
          <div style={{
            pointerEvents: 'all',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px'
          }}>
            <button
              onClick={() => setShowSqlInput(true)}
              style={{
                padding: '14px 32px', fontSize: '16px', fontWeight: 600,
                background: '#16a34a', color: 'white', border: 'none',
                borderRadius: '8px', cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(22,163,74,0.3)',
              }}
            >
              📥 Import Schema
            </button>
            <p style={{ fontSize: '12px', color: '#94a3b8', margin: 0 }}>
              or use <b style={{ color: '#2563eb' }}>+ Add Table</b> on the left
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

const btnStyle = (bg: string): React.CSSProperties => ({
  padding: '10px 16px',
  background: bg,
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 600,
  fontSize: '13px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  whiteSpace: 'nowrap',
})

export default App