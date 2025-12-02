function About() {
  // 发展历程数据
  const timeline = [
    {
      year: '2010年',
      event: '深圳市霞智科技有限公司成立，专注于电子测试测量解决方案'
    },
    {
      year: '2015年',
      event: '业务扩展，开始涉足清洁机器人领域，研发首款商用清洁机器人'
    },
    {
      year: '2018年',
      event: '推出Skywalker系列清洁机器人，获得市场广泛认可'
    },
    {
      year: '2020年',
      event: '产品升级，引入AI技术，实现智能导航和自主避障'
    },
    {
      year: '2022年',
      event: '推出Titan系列重型工业清洁机器人，拓展工业清洁市场'
    },
    {
      year: '2024年',
      event: '发布Skywalker GT下一代清洁机器人，引领行业技术发展'
    }
  ]

  return (
    <div className="about">
      <h1 className="page-title">关于我们</h1>
      
      {/* 公司简介 */}
      <div className="about-section">
        <h3>公司简介</h3>
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <p style={{ marginBottom: '15px', fontSize: '16px', color: '#666', lineHeight: '1.8' }}>
              深圳市霞智科技有限公司成立于2010年，是通用电子测试测量解决方案提供商，各类中小型高新技术企业设备提供商。
            </p>
            <p style={{ marginBottom: '15px', fontSize: '16px', color: '#666', lineHeight: '1.8' }}>
              霞智科技以“无线沟通，沟通无极限”企业使命，业务聚焦于精密测试测量仪器的租赁、销售、维护、计量及测试环境搭建等一站式服务。
            </p>
            <p style={{ marginBottom: '15px', fontSize: '16px', color: '#666', lineHeight: '1.8' }}>
              同时，公司积极布局清洁机器人领域，致力于为客户提供高效、智能的清洁解决方案，产品涵盖商业清洁机器人、工业清洁机器人、智慧园区清洁解决方案等。
            </p>
            <p style={{ marginBottom: '15px', fontSize: '16px', color: '#666', lineHeight: '1.8' }}>
              霞智科技，秉承以“探索科技赋能，深耕服务创新”的宗旨。在行业所趋中坚定发展方向，充利用自身的优势，持续深耕5G、光通讯制造等新兴产业方向测试测量应用高新技术企业，为行业提供各类电子测量仪器，以满足客户，特别是中小型高新技术企业，中短期租赁测试测量仪器使用。
            </p>
            <p style={{ marginBottom: '15px', fontSize: '16px', color: '#666', lineHeight: '1.8' }}>
              助力客户降低技术投资和测试测量成本，提高工作效率和测试效果。 通过创新服务及精益管理与客户实现共赢发展，为全方位推动战略性新兴产业高质量发展贡献企业的力量。
            </p>
          </div>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <img 
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
              alt="霞智科技" 
              style={{ width: '100%', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
            />
          </div>
        </div>
      </div>
      
      {/* 发展历程 */}
      <div className="about-section">
        <h3>发展历程</h3>
        <div style={{ position: 'relative', paddingLeft: '40px' }}>
          {/* 时间线 */}
          <div style={{ 
            position: 'absolute', 
            left: '15px', 
            top: '0', 
            bottom: '0', 
            width: '2px', 
            backgroundColor: '#007bff' 
          }}></div>
          
          {/* 时间点 */}
          {timeline.map((item, index) => (
            <div key={index} style={{ marginBottom: '40px', position: 'relative' }}>
              {/* 时间点标记 */}
              <div style={{ 
                position: 'absolute', 
                left: '-35px', 
                top: '5px', 
                width: '20px', 
                height: '20px', 
                borderRadius: '50%', 
                backgroundColor: '#007bff', 
                border: '4px solid #fff', 
                boxShadow: '0 0 0 2px #007bff' 
              }}></div>
              
              {/* 时间点内容 */}
              <div>
                <h4 style={{ marginBottom: '10px', fontSize: '20px', color: '#333' }}>{item.year}</h4>
                <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8' }}>{item.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* 企业文化 */}
      <div className="about-section">
        <h3>企业文化</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
          <div className="solution-item">
            <h4 style={{ marginBottom: '15px', fontSize: '20px' }}>核心价值</h4>
            <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8' }}>客户为中心，服务客户，成就客户</p>
          </div>
          <div className="solution-item">
            <h4 style={{ marginBottom: '15px', fontSize: '20px' }}>企业使命</h4>
            <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8' }}>无线沟通，沟通无极限</p>
          </div>
          <div className="solution-item">
            <h4 style={{ marginBottom: '15px', fontSize: '20px' }}>企业愿景</h4>
            <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8' }}>成为全球领先的智能清洁解决方案提供商</p>
          </div>
          <div className="solution-item">
            <h4 style={{ marginBottom: '15px', fontSize: '20px' }}>经营理念</h4>
            <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8' }}>探索科技赋能，深耕服务创新</p>
          </div>
        </div>
      </div>
      
      {/* 服务内容 */}
      <div className="about-section">
        <h3>服务内容</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
          <div className="solution-item">
            <h4 style={{ marginBottom: '15px', fontSize: '20px' }}>测试方案</h4>
            <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8' }}>提供更稳定、更可靠和更经济的测试测量解决方案，广泛应用于研发、生产与现场测试。</p>
          </div>
          <div className="solution-item">
            <h4 style={{ marginBottom: '15px', fontSize: '20px' }}>仪器仪表销售</h4>
            <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8' }}>产品线不断丰富，涵盖通用电子测试测量仪器的主要产品，为客户节省大量前期投资。</p>
          </div>
          <div className="solution-item">
            <h4 style={{ marginBottom: '15px', fontSize: '20px' }}>仪器仪表租赁</h4>
            <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8' }}>提供更经济灵活的柔性仪器调用渠道和方案，确保企业适应多变的市场和客户订单周期。</p>
          </div>
          <div className="solution-item">
            <h4 style={{ marginBottom: '15px', fontSize: '20px' }}>清洁机器人解决方案</h4>
            <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.8' }}>提供高效、智能的清洁机器人解决方案，涵盖商业、工业、智慧园区等多个领域。</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About