import { useParams, Link } from 'react-router-dom'

function NewsDetail() {
  const { id } = useParams()

  // 新闻数据
  const news = {
    '1': {
      title: '数据中心光纤运维神器！EXFO FAV-3150 让检测效率提 3 倍',
      date: '2025.11.14',
      category: '产品资讯',
      content: `对于通信运维人员而言，光纤端面检测常遇信号不稳、判断难、效率低等问题。EXFO FAV-3150 便携式光纤端面检测显微镜可轻松解决，它具备 270 倍高清光学放大系统，能清晰呈现细微缺陷，还能自动对焦、智能判定结果，新手也易操作。

机身按军规标准设计，防摔且续航达 8 小时，兼容 LC/SC/FC 主流接头。相比传统方式，它检测效率提升 3 倍以上，还能减少返工，助力运维人员高效完成 5G 基站、数据中心等场景的光纤检测工作。

EXFO FAV-3150 便携式光纤端面检测显微镜的主要特点：
1. 270 倍高清光学放大系统，清晰呈现细微缺陷
2. 自动对焦、智能判定结果，操作简单易上手
3. 军规标准设计，防摔耐用
4. 8 小时长续航，满足长时间工作需求
5. 兼容 LC/SC/FC 主流接头
6. 检测效率提升 3 倍以上，减少返工

该产品广泛应用于 5G 基站、数据中心、通信机房等场景，为光纤检测工作提供了高效、可靠的解决方案。`
    },
    '2': {
      title: '关于10G光模块中SR, LR, LRM, ER 和 ZR的区别?',
      date: '2024.07.09',
      category: 'FAQ',
      content: `SR, LR, LRM, ER 和 ZR 是 10GIEEE 标准中比较常见的模块类型, 但是10g SR,LR, LRM, ER和ZR之间有什么区别呢？首先我们需要知道它们各自代表的含义。

在光纤通信中, SR, LR, LRM, ER 和ZR是10G光模块传输中的一种距离术语。

- SR表示短距离(Short Reach)
- LR表示长距离(Long Reach)
- LRM 表示长度延伸多点模式(Long Reach Multimode)
- ER 表示超长距离(Extended Reach)
- ZR则表示最长距离(ZeRo dispersion-shifted fiber Reach)

不同类型的光模块在传输距离、传输介质、应用场景等方面存在差异：

1. SR光模块：
   - 传输距离：通常为300米
   - 传输介质：多模光纤
   - 应用场景：数据中心内部短距离连接

2. LR光模块：
   - 传输距离：通常为10公里
   - 传输介质：单模光纤
   - 应用场景：数据中心之间的长距离连接

3. LRM光模块：
   - 传输距离：通常为220米
   - 传输介质：多模光纤
   - 应用场景：使用旧多模光纤的升级场景

4. ER光模块：
   - 传输距离：通常为40公里
   - 传输介质：单模光纤
   - 应用场景：城域网连接

5. ZR光模块：
   - 传输距离：通常为80公里
   - 传输介质：单模光纤
   - 应用场景：长途骨干网连接

选择合适的光模块类型需要根据实际应用场景、传输距离和预算等因素综合考虑。`
    },
    '3': {
      title: 'Rohde & Schwarz SMA100B 罗德 射频和微波信号发生器',
      date: '2024.06.11',
      category: '产品资讯',
      content: `SMA100b是由Rohde & Schwarz公司生产的一款射频和微波信号发生器，它提供了卓越的性能，能够在维持最高输出功率的同时提供最纯净的输出信号。这款信号发生器适用于射频半导体、无线通信、航空航天和国防等领域的模块和系统测试与测量任务。

主要特点：
- 频率范围：SMA100b的频率范围从8kHz到3GHz、6GHz、12.75GHz、20GHz、31.8GHz、40GHz、50GHz或67GHz，在过范围模式下最高可达72GHz。
- 相位噪声：在10 GHz、10 kHz偏移时，SSB相位噪声为-132 dBc（典型值），几乎没有宽带噪声，在10 GHz、30 MHz偏移时为-162 dBc（测量值）。
- 输出功率：在宽频率范围内最大输出功率超过30 dBm，且具有极低的谐波。
- 用户界面：采用触摸显示屏的先进图形用户界面，配备7"大显示屏和多个前面板连接器，操作界面符合人体工程学。

应用场景：
SMA100b因其优异的性能，可以在射频半导体、无线通信、航空航天和国防等领域的测试与测量任务中发挥关键作用。它能够生成具有极高稳定性和最大无杂散动态范围的信号，覆盖从研发到生产、服务和维护的所有阶段。

SMA100b是一款高性能的射频和微波信号发生器，适合于各种高要求的测试与测量任务。它的高频率范围、低相位噪声、高输出功率和用户友好的操作界面使其成为相关领域专业人士的优选工具。`
    }
  }

  const newsItem = news[id]

  if (!newsItem) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 0' }}>
        <h1>新闻不存在</h1>
        <p>您访问的新闻不存在或已下架</p>
        <Link to="/news" className="btn">返回新闻列表</Link>
      </div>
    )
  }

  return (
    <div className="news-detail">
      <h1 className="page-title">{newsItem.title}</h1>
      
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div className="meta" style={{ fontSize: '16px', color: '#666' }}>
          <span>{newsItem.category} | </span>
          <span>{newsItem.date}</span>
        </div>
      </div>
      
      <div style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '40px', 
        borderRadius: '8px',
        lineHeight: '1.8',
        fontSize: '16px',
        color: '#333'
      }}>
        {newsItem.content.split('\n').map((paragraph, index) => (
          <p key={index} style={{ marginBottom: '20px' }}>{paragraph}</p>
        ))}
      </div>
      
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <Link to="/news" className="btn">返回新闻列表</Link>
      </div>
    </div>
  )
}

export default NewsDetail