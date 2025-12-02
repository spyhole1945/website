function Solutions() {
  // 解决方案数据
  const solutions = [
    {
      id: '1',
      title: '工业清洁解决方案',
      description: '为工业场景提供高效、智能的清洁解决方案，包括工厂、仓库、物流中心等大型工业场所。',
      features: [
        '大面积高效清洁',
        '适应复杂工业环境',
        '智能路径规划',
        '远程监控与管理',
        '降低人力成本'
      ]
    },
    {
      id: '2',
      title: '商业清洁解决方案',
      description: '为商业场景提供专业的清洁解决方案，包括办公室、商场、酒店、医院等场所。',
      features: [
        '静音作业，不影响正常运营',
        '高标准清洁质量',
        '灵活的工作时间安排',
        '智能调度与管理',
        '提升企业形象'
      ]
    },
    {
      id: '3',
      title: '智慧园区解决方案',
      description: '为智慧园区提供全方位的清洁解决方案，实现园区清洁的智能化、自动化管理。',
      features: [
        '园区全覆盖清洁',
        '与园区管理系统集成',
        '大数据分析与优化',
        '节能环保',
        '提升园区品质'
      ]
    },
    {
      id: '4',
      title: '定制化清洁解决方案',
      description: '根据客户的特殊需求，提供定制化的清洁解决方案，满足不同场景的清洁需求。',
      features: [
        '个性化需求分析',
        '定制化产品配置',
        '专业的方案设计',
        '完善的售后服务',
        '持续优化与改进'
      ]
    }
  ]

  return (
    <div className="solutions">
      <h1 className="page-title">解决方案</h1>
      
      <div style={{ textAlign: 'center', marginBottom: '60px', maxWidth: '800px', marginLeft: 'auto', marginRight: 'auto' }}>
        <p style={{ fontSize: '18px', color: '#666', lineHeight: '1.8' }}>
          霞智科技始终以客户需求为中心，坚持技术创新，深化场景与服务机器人的融合，为用户提供更专业，更高效，更智能的全栈清洁解决方案。
        </p>
      </div>
      
      <div className="solutions">
        {solutions.map(solution => (
          <div className="solution-item" key={solution.id}>
            <h3>{solution.title}</h3>
            <p style={{ marginBottom: '20px', fontSize: '16px', color: '#666', lineHeight: '1.8' }}>{solution.description}</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {solution.features.map((feature, index) => (
                <li key={index} style={{ 
                  backgroundColor: '#e9ecef', 
                  padding: '8px 16px', 
                  borderRadius: '20px', 
                  fontSize: '14px',
                  color: '#495057'
                }}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Solutions