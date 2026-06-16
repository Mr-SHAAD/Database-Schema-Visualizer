export function parseSQL(sql: string) {
  const tables: any[] = []
  const edges: any[] = []

  const tableRegex = /CREATE TABLE\s+(\w+)\s*\(([\s\S]*?)\);/gi
  let match
  let yOffset = 100

  while ((match = tableRegex.exec(sql)) !== null) {
    const tableName = match[1]
    const body = match[2]

    const columns: { name: string; type: string }[] = []
    const lines = body.split(',')

    lines.forEach((line) => {
      line = line.trim()
      if (!line) return

      const refMatch = line.match(/(\w+)\s+\w+.*REFERENCES\s+(\w+)/i)
      const colMatch = line.match(/^(\w+)\s+([\w()]+)/)

      if (colMatch) {
        const colName = colMatch[1]
        const colType = colMatch[2]
        columns.push({ name: colName, type: colType.toUpperCase() })

        if (refMatch) {
          edges.push({
            source: tableName,
            target: refMatch[2],
            sourceCol: colName,
          })
        }
      }
    })

    tables.push({
      name: tableName,
      columns,
      x: 100 + (tables.length % 3) * 350,
      y: yOffset + Math.floor(tables.length / 3) * 250,
    })
  }

  return { tables, edges }
}