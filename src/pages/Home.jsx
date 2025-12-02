import { Link } from 'react-router-dom'
// 引入本地图片
import skywalkerGt from '../assets/images/products/skywalker-gt.png'
import skywalker50 from '../assets/images/products/skywalker-50.png'
import titan810 from '../assets/images/products/titan-810.png'

function Home() {
  return (
    <div className="home">
      {/* 横幅区域 */}
      <section className="banner" style={{ 
        backgroundImage: 'url(https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '500px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        textAlign: 'center'
      }}>
        <div className="banner-content">
          <h1 style={{ fontSize: '48px', marginBottom: '20px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>下一代工业清洁智能机器人</h1>
          <p style={{ fontSize: '20px', marginBottom: '30px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>全维感知，品质进阶，驾驭全场景</p>
          <Link to="/products" className="btn" style={{ fontSize: '18px', padding: '12px 30px' }}>了解产品</Link>
        </div>
      </section>

      {/* 公司简介 */}
      <section className="company-intro" style={{ padding: '60px 0' }}>
        <h2 className="page-title">关于霞智科技</h2>
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <h3 style={{ marginBottom: '20px', fontSize: '24px' }}>电子测试行业的科技企业</h3>
            <p style={{ marginBottom: '15px', fontSize: '16px', color: '#666' }}>深圳市霞智科技有限公司成立于2010年，是通用电子测试测量解决方案提供商，各类中小型高新技术企业设备提供商。</p>
            <p style={{ marginBottom: '15px', fontSize: '16px', color: '#666' }}>霞智科技以“无线沟通，沟通无极限”企业使命，业务聚焦于精密测试测量仪器的租赁、销售、维护、计量及测试环境搭建等一站式服务。</p>
            <p style={{ marginBottom: '30px', fontSize: '16px', color: '#666' }}>助力客户降低技术投资和测试测量成本，提高工作效率和测试效果。通过创新服务及精益管理与客户实现共赢发展。</p>
            <Link to="/about" className="btn">了解更多</Link>
          </div>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <img 
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
              alt="霞智科技" 
              style={{ width: '100%', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
            />
          </div>
        </div>
      </section>

      {/* 主要服务 */}
      <section className="services" style={{ padding: '60px 0', backgroundColor: '#f8f9fa' }}>
        <h2 className="page-title">我们的服务</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '40px' }}>
          <div className="service-item" style={{ textAlign: 'center', padding: '30px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>测试方案</h3>
            <p style={{ color: '#666' }}>提供更稳定、更可靠和更经济的测试测量解决方案，广泛应用于研发、生产与现场测试。</p>
          </div>
          <div className="service-item" style={{ textAlign: 'center', padding: '30px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>仪器仪表销售</h3>
            <p style={{ color: '#666' }}>产品线不断丰富，涵盖通用电子测试测量仪器的主要产品，为客户节省大量前期投资。</p>
          </div>
          <div className="service-item" style={{ textAlign: 'center', padding: '30px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>仪器仪表租赁</h3>
            <p style={{ color: '#666' }}>提供更经济灵活的柔性仪器调用渠道和方案，确保企业适应多变的市场和客户订单周期。</p>
          </div>
          <div className="service-item" style={{ textAlign: 'center', padding: '30px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>设备维修</h3>
            <p style={{ color: '#666' }}>专业的设备维修服务，确保仪器设备的正常运行，延长设备使用寿命。</p>
          </div>
        </div>
      </section>

      {/* 产品展示 */}
      <section className="products-showcase" style={{ padding: '60px 0' }}>
        <h2 className="page-title">核心产品</h2>
        <div className="product-cards">
          <div className="product-card">
            <img src={skywalkerGt} alt="Skywalker GT" />
            <div className="product-card-content">
              <h3>Skywalker GT</h3>
              <p>下一代室内高性能中型清洁机器人，全维感知，品质进阶，驾驭全场景。</p>
              <Link to="/products/gt" className="btn">查看详情</Link>
            </div>
          </div>
          <div className="product-card">
            <img src={skywalker50} alt="Skywalker 50" />
            <div className="product-card-content">
              <h3>Skywalker 50</h3>
              <p>高效智能清洁机器人，适用于各种商业和工业场景，提供卓越的清洁效果。</p>
              <Link to="/products/50" className="btn">查看详情</Link>
            </div>
          </div>
          <div className="product-card">
            <img src={titan810} alt="Titan 810" />
            <div className="product-card-content">
              <h3>Titan 810</h3>
              <p>重型工业清洁机器人，具备强大的清洁能力，适用于大型工业场所。</p>
              <Link to="/products/810" className="btn">查看详情</Link>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <Link to="/products" className="btn">查看全部产品</Link>
        </div>
      </section>
    </div>
  )
}

export default Home