import { Handle, Position } from 'reactflow'
import { useState } from 'react'

interface Column {
  name: string
  type: string
}

interface TableNodeData {
  label: string
  columns: Column[]
  onAddColumn?: (newColumn: Column) => void
  onDeleteColumn?: (index: number) => void
  onDeleteTable?: () => void
  onRename?: (newName: string) => void
}

function TableNode({ data }: { data: TableNodeData }) {
  const [showInput, setShowInput] = useState(false)
  const [colName, setColName] = useState('')
  const [colType, setColType] = useState('VARCHAR')

  const handleAdd = () => {
    if (colName.trim() === '') return
    data.onAddColumn?.({ name: colName, type: colType })
    setColName('')
    setShowInput(false)
  }

  return (
    <div style={{
      border: '1px solid #333',
      borderRadius: '6px',
      background: 'white',
      minWidth: '120px',
      maxWidth: '150px',
      fontSize: '10px',
    }}>

      {/* Header */}
      <div style={{
        background: '#2563eb',
        color: 'white',
        padding: '4px',
        fontWeight: 'bold',
        fontSize: '12px',
        borderRadius: '6px 6px 0 0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingLeft: '8px',
        paddingRight: '8px',
      }}>
        <span
          onDoubleClick={() => {
            const newName = prompt('Rename table:', data.label)
            if (newName) data.onRename?.(newName)
          }}
          style={{ cursor: 'text', flex: 1 }}
          title="Double-click to rename"
        >
          {data.label}
        </span>
        <span
          onClick={() => data.onDeleteTable?.()}
          style={{ cursor: 'pointer', fontSize: '14px', marginLeft: '6px' }}
          title="Delete table"
        >
          🗑️
        </span>
      </div>

      {/* Columns */}
      <div>
        {data.columns.map((col, i) => (
          <div key={i} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '3px 6px',
            borderBottom: '1px solid #eee',
            fontSize: '11px',
          }}>
            <span>{col.name}</span>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <span style={{ color: '#888' }}>{col.type}</span>
              <span
                onClick={() => data.onDeleteColumn?.(i)}
                style={{ cursor: 'pointer', color: '#e11d48', fontSize: '12px' }}
              >
                ✕
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Column */}
      {showInput ? (
        <div style={{ padding: '6px', display: 'flex', gap: '4px' }}>
          <input
            value={colName}
            onChange={(e) => setColName(e.target.value)}
            placeholder="column name"
            style={{ width: '60%', fontSize: '12px', padding: '2px' }}
          />
          <select
            value={colType}
            onChange={(e) => setColType(e.target.value)}
            style={{ fontSize: '12px' }}
          >
            <option>VARCHAR</option>
            <option>INT</option>
            <option>DECIMAL</option>
            <option>BOOLEAN</option>
            <option>DATE</option>
            <option>TEXT</option>
          </select>
          <button onClick={handleAdd} style={{ fontSize: '12px' }}>✓</button>
          <button onClick={() => setShowInput(false)} style={{ fontSize: '12px' }}>✕</button>
        </div>
      ) : (
        <div
          onClick={() => setShowInput(true)}
          style={{
            textAlign: 'center',
            padding: '6px',
            fontSize: '10px',
            color: '#2563eb',
            cursor: 'pointer',
            borderTop: '1px solid #eee',
          }}
        >
          + Add Column
        </div>
      )}

      <Handle type="source" position={Position.Right} />
      <Handle type="target" position={Position.Left} />
    </div>
  )
}

export default TableNode