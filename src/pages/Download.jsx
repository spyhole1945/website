function Download() {
  // 下载中心数据
  const downloads = {
    productManuals: [
      {
        id: '1',
        title: 'Skywalker GT 产品手册',
        date: '2024.06.11',
        size: '5.2 MB',
        format: 'PDF',
        link: '#'
      },
      {
        id: '2',
        title: 'Skywalker 50 产品手册',
        date: '2024.05.20',
        size: '4.8 MB',
        format: 'PDF',
        link: '#'
      },
      {
        id: '3',
        title: 'Titan 810 产品手册',
        date: '2024.04.15',
        size: '6.1 MB',
        format: 'PDF',
        link: '#'
      },
      {
        id: '4',
        title: '清洁机器人产品选型指南',
        date: '2024.03.10',
        size: '3.5 MB',
        format: 'PDF',
        link: '#'
      }
    ],
    dataManuals: [
      {
        id: '5',
        title: '工业清洁解决方案白皮书',
        date: '2024.07.01',
        size: '8.3 MB',
        format: 'PDF',
        link: '#'
      },
      {
        id: '6',
        title: '商业清洁市场调研报告',
        date: '2024.06.15',
        size: '7.2 MB',
        format: 'PDF',
        link: '#'
      },
      {
        id: '7',
        title: '智慧园区清洁解决方案案例集',
        date: '2024.05.10',
        size: '9.5 MB',
        format: 'PDF',
        link: '#'
      },
      {
        id: '8',
        title: '清洁机器人技术发展趋势',
        date: '2024.04.05',
        size: '5.8 MB',
        format: 'PDF',
        link: '#'
      }
    ]
  }

  return (
    <div className="download">
      <h1 className="page-title">下载中心</h1>
      
      <div className="download-categories">
        {/* 产品手册 */}
        <div className="download-category">
          <h3>产品手册</h3>
          <ul className="download-list">
            {downloads.productManuals.map(item => (
              <li key={item.id}>
                <a href={item.link} download>
                  <span>{item.title}</span>
                  <span style={{ color: '#666', fontSize: '14px' }}>
                    {item.date} | {item.size} | {item.format}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        
        {/* 资料手册 */}
        <div className="download-category">
          <h3>资料手册</h3>
          <ul className="download-list">
            {downloads.dataManuals.map(item => (
              <li key={item.id}>
                <a href={item.link} download>
                  <span>{item.title}</span>
                  <span style={{ color: '#666', fontSize: '14px' }}>
                    {item.date} | {item.size} | {item.format}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Download