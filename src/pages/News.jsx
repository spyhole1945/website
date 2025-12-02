import { Link } from 'react-router-dom'

function News() {
  // 新闻数据
  const news = [
    {
      id: '1',
      title: '数据中心光纤运维神器！EXFO FAV-3150 让检测效率提 3 倍',
      date: '2025.11.14',
      category: '产品资讯',
      summary: '对于通信运维人员而言，光纤端面检测常遇信号不稳、判断难、效率低等问题。EXFO FAV-3150 便携式光纤端面检测显微镜可轻松解决，它具备 270 倍高清光学放大系统...',
      link: '/news/1'
    },
    {
      id: '2',
      title: '关于10G光模块中SR, LR, LRM, ER 和 ZR的区别?',
      date: '2024.07.09',
      category: 'FAQ',
      summary: 'SR, LR, LRM, ER 和 ZR 是 10GIEEE 标准中比较常见的模块类型, 但是10g SR,LR, LRM, ER和ZR之间有什么区别呢？首先我们需要知道它们各自代表的含义...',
      link: '/news/2'
    },
    {
      id: '3',
      title: 'Rohde & Schwarz SMA100B 罗德 射频和微波信号发生器',
      date: '2024.06.11',
      category: '产品资讯',
      summary: 'SMA100b是由Rohde & Schwarz公司生产的一款射频和微波信号发生器，它提供了卓越的性能，能够在维持最高输出功率的同时提供最纯净的输出信号...',
      link: '/news/3'
    }
  ]

  return (
    <div className="news">
      <h1 className="page-title">新闻动态</h1>
      
      {/* 新闻分类导航 */}
      <div style={{ marginBottom: '40px', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', gap: '20px', backgroundColor: '#f8f9fa', padding: '10px', borderRadius: '8px' }}>
          <Link to="/news" className="btn" style={{ backgroundColor: '#007bff' }}>全部新闻</Link>
          <Link to="/news?category=产品资讯" className="btn" style={{ backgroundColor: '#6c757d' }}>产品资讯</Link>
          <Link to="/news?category=新闻资讯" className="btn" style={{ backgroundColor: '#6c757d' }}>新闻资讯</Link>
          <Link to="/news?category=FAQ" className="btn" style={{ backgroundColor: '#6c757d' }}>FAQ</Link>
        </div>
      </div>

      {/* 新闻列表 */}
      <div className="news-list">
        {news.map(item => (
          <div className="news-item" key={item.id}>
            <h3><Link to={item.link} style={{ color: '#333', textDecoration: 'none' }}>{item.title}</Link></h3>
            <div className="meta">
              <span>{item.category} | </span>
              <span>{item.date}</span>
            </div>
            <p>{item.summary}</p>
            <Link to={item.link} className="btn">了解详情</Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default News