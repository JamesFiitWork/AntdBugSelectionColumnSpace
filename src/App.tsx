import { useState } from 'react'
import { Checkbox, Table, type TableProps } from 'antd'
import styles from './App.module.css'

function App() {
  const [fixedLayout, setFixedLayout] = useState(false)

  const rowSelection: TableProps['rowSelection'] = {
    type: 'radio',
    columnWidth: 0,
  }

  const columns = [
    {
      title: 'Column',
      dataIndex: 'column',
      key: 'column',
    },
  ]

  const dataSource = [
    {
      key: '1',
      column: 'Data',
    },
  ]

  return (
    <div>
      <Checkbox
        checked={fixedLayout}
        onChange={(e) => setFixedLayout(e.target.checked)}
      >
        tableLayout: fixed
      </Checkbox>
      <div style={{ width: 640, height: 480, border: '1px solid black' }}>
        <Table
          className={styles.demoTable}
          rowSelection={rowSelection}
          columns={columns}
          dataSource={dataSource}
          tableLayout={fixedLayout ? 'fixed' : undefined}
          pagination={false}
        />
      </div>
    </div>
  )
}

export default App
