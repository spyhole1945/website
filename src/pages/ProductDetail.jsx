import { useParams, Link } from 'react-router-dom'
// 引入本地图片
import skywalkerGt from '../assets/images/products/skywalker-gt.png'
import skywalker50 from '../assets/images/products/skywalker-50.png'
import titan810 from '../assets/images/products/titan-810.png'

function ProductDetail() {
  const { id } = useParams()

  // 产品数据
  const products = {
    gt: {
      name: 'Skywalker GT',
      description: '下一代室内高性能中型清洁机器人，全维感知，品质进阶，驾驭全场景。',
      image: skywalkerGt,
      features: [
        {
          title: 'AI 决策·全维覆盖',
          desc: '通过集成 3D LiDAR、RGB-D 视觉和超声波传感器，Skywalker GT 可精准识别悬空、低位及移动障碍物。'
        },
        {
          title: '精准感知·安全护航',
          desc: '实现精准定位、路径规划、避障、防跌落、急停及安全防撞。'
        },
        {
          title: '顶级性能·行业领先',
          desc: '33KG对地压力，极致清洁表现，以专业力量，定义行业未来。'
        },
        {
          title: '60dB 静音作业',
          desc: '完美适配噪音敏感环境，不会影响正常工作和生活。'
        },
        {
          title: '5小时洗地 持久续航',
          desc: '高效运作，不间断的清洁体验，满足长时间工作需求。'
        }
      ],
      applicableScenarios: [
        '办公室',
        '商场',
        '医院',
        '酒店',
        '工厂',
        '学校'
      ],
      applicableFloors: [
        '瓷砖',
        '水磨石',
        '大理石',
        '环氧地坪',
        '水泥地'
      ]
    },
    50: {
      name: 'Skywalker 50',
      description: '高效智能清洁机器人，适用于各种商业和工业场景，提供卓越的清洁效果。',
      image: skywalker50,
      features: [
        {
          title: '高效清洁',
          desc: '强大的清洁能力，能够快速清除各种污渍和灰尘。'
        },
        {
          title: '智能导航',
          desc: '采用先进的导航技术，能够自主规划清洁路径，避免重复清洁。'
        },
        {
          title: '长续航',
          desc: '大容量电池，支持长时间连续工作，满足大面积清洁需求。'
        },
        {
          title: '易于维护',
          desc: '模块化设计，核心零部件10分钟更换，维护成本低。'
        }
      ],
      applicableScenarios: [
        '办公室',
        '商场',
        '医院',
        '酒店'
      ],
      applicableFloors: [
        '瓷砖',
        '大理石',
        '环氧地坪',
        '木地板'
      ]
    },
    810: {
      name: 'Titan 810',
      description: '重型工业清洁机器人，具备强大的清洁能力，适用于大型工业场所。',
      image: titan810,
      features: [
        {
          title: '重型清洁',
          desc: '强大的清洁能力，能够处理重型工业场所的各种污渍和灰尘。'
        },
        {
          title: '大面积覆盖',
          desc: '高效的清洁效率，能够快速覆盖大面积区域。'
        },
        {
          title: '耐用设计',
          desc: '采用坚固耐用的材料，能够适应恶劣的工业环境。'
        },
        {
          title: '智能控制系统',
          desc: '先进的智能控制系统，能够实现自主导航和路径规划。'
        }
      ],
      applicableScenarios: [
        '工厂',
        '仓库',
        '物流中心',
        '大型场馆'
      ],
      applicableFloors: [
        '水泥地',
        '环氧地坪',
        '耐磨砖',
        '金刚砂地坪'
      ]
    }
  }

  const product = products[id]

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0' }}>
        <h1>产品不存在</h1>
        <p>您访问的产品不存在或已下架</p>
        <Link to="/products" className="btn">返回产品列表</Link>
      </div>
    )
  }

  return (
    <div className="product-detail">
      <h1 className="page-title">{product.name}</h1>
      
      {/* 产品基本信息 */}
      <div style={{ display: 'flex', gap: '40px', marginBottom: '60px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
          />
        </div>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2 style={{ marginBottom: '20px', fontSize: '28px' }}>{product.name}</h2>
          <p style={{ marginBottom: '30px', fontSize: '16px', color: '#666', lineHeight: '1.8' }}>{product.description}</p>
          
          <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>适用场景</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '30px' }}>
            {product.applicableScenarios.map((scenario, index) => (
              <span key={index} style={{ 
                backgroundColor: '#f8f9fa', 
                padding: '8px 16px', 
                borderRadius: '20px', 
                fontSize: '14px',
                color: '#666'
              }}>{scenario}</span>
            ))}
          </div>
          
          <h3 style={{ marginBottom: '15px', fontSize: '20px' }}>适用地面</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '30px' }}>
            {product.applicableFloors.map((floor, index) => (
              <span key={index} style={{ 
                backgroundColor: '#f8f9fa', 
                padding: '8px 16px', 
                borderRadius: '20px', 
                fontSize: '14px',
                color: '#666'
              }}>{floor}</span>
            ))}
          </div>
          
          <Link to="/contact" className="btn" style={{ fontSize: '16px', padding: '12px 30px' }}>联系我们</Link>
        </div>
      </div>
      
      {/* 产品特点 */}
      <div style={{ marginBottom: '60px' }}>
        <h2 style={{ marginBottom: '40px', fontSize: '28px', textAlign: 'center' }}>产品特点</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          {product.features.map((feature, index) => (
            <div key={index} className="solution-item">
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* 返回产品列表 */}
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <Link to="/products" className="btn">返回产品列表</Link>
      </div>
    </div>
  )
}

export default ProductDetail