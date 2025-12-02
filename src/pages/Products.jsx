import { Link } from 'react-router-dom'
// 引入本地图片
import skywalkerGt from '../assets/images/products/skywalker-gt.png'
import skywalker50 from '../assets/images/products/skywalker-50.png'
import titan810 from '../assets/images/products/titan-810.png'

function Products() {

  // 产品数据
  const products = [
    {
      id: 'gt',
      name: 'Skywalker GT',
      description: '下一代室内高性能中型清洁机器人，全维感知，品质进阶，驾驭全场景。',
      image: skywalkerGt,
      features: ['全维感知', '33KG对地压力', '60dB静音作业', '5小时持久续航']
    },
    {
      id: '50',
      name: 'Skywalker 50',
      description: '高效智能清洁机器人，适用于各种商业和工业场景，提供卓越的清洁效果。',
      image: skywalker50,
      features: ['高效清洁', '智能导航', '长续航', '易于维护']
    },
    {
      id: '810',
      name: 'Titan 810',
      description: '重型工业清洁机器人，具备强大的清洁能力，适用于大型工业场所。',
      image: titan810,
      features: ['重型清洁', '大面积覆盖', '耐用设计', '智能控制系统']
    }
  ]

  return (
    <div className="products">
      <h1 className="page-title">产品中心</h1>
      
      {/* 产品分类导航 */}
      <div style={{ marginBottom: '40px', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', gap: '20px', backgroundColor: '#f8f9fa', padding: '10px', borderRadius: '8px' }}>
          <Link to="/products" className="btn" style={{ backgroundColor: '#007bff' }}>全部产品</Link>
          <Link to="/products/gt" className="btn" style={{ backgroundColor: '#6c757d' }}>Skywalker GT</Link>
          <Link to="/products/50" className="btn" style={{ backgroundColor: '#6c757d' }}>Skywalker 50</Link>
          <Link to="/products/810" className="btn" style={{ backgroundColor: '#6c757d' }}>Titan 810</Link>
        </div>
      </div>

      {/* 产品列表 */}
      <div className="product-cards">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <div className="product-card-content">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <ul style={{ marginBottom: '15px', paddingLeft: '20px', color: '#666' }}>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <Link to={`/products/${product.id}`} className="btn">查看详情</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products