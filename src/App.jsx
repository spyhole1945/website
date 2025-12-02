import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
import Solutions from './pages/Solutions'
import About from './pages/About'
import Download from './pages/Download'
import Contact from './pages/Contact'

function App() {
  return (
    <Router>
      {/* 导航栏 */}
      <header className="header">
        <div className="container">
          <nav className="nav">
            <Link to="/" className="logo">霞智科技</Link>
            <ul className="nav-links">
              <li><Link to="/">首页</Link></li>
              <li><Link to="/products">产品中心</Link></li>
              <li><Link to="/news">新闻动态</Link></li>
              <li><Link to="/solutions">解决方案</Link></li>
              <li><Link to="/about">关于我们</Link></li>
              <li><Link to="/download">下载中心</Link></li>
              <li><Link to="/contact">联系我们</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="content">
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/about" element={<About />} />
            <Route path="/download" element={<Download />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>霞智科技</h3>
              <p>专业的工业清洁机器人解决方案提供商</p>
              <p>致力于为客户提供高效、智能的清洁服务</p>
            </div>
            <div className="footer-section">
              <h3>快速链接</h3>
              <p><Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>首页</Link></p>
              <p><Link to="/products" style={{ color: '#fff', textDecoration: 'none' }}>产品中心</Link></p>
              <p><Link to="/solutions" style={{ color: '#fff', textDecoration: 'none' }}>解决方案</Link></p>
              <p><Link to="/contact" style={{ color: '#fff', textDecoration: 'none' }}>联系我们</Link></p>
            </div>
            <div className="footer-section">
              <h3>联系方式</h3>
              <p>电话：400-123-4567</p>
              <p>邮箱：info@xzrobot.com</p>
              <p>地址：上海市浦东新区张江高科技园区</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 霞智科技. 保留所有权利.</p>
          </div>
        </div>
      </footer>
    </Router>
  )
}

export default App