function Contact() {
  return (
    <div className="contact">
      <h1 className="page-title">联系我们</h1>
      
      <div className="contact-info">
        <div className="contact-item">
          <h3>联系电话</h3>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}>400-123-4567</p>
          <p style={{ fontSize: '16px', color: '#666' }}>周一至周五 9:00-18:00</p>
        </div>
        
        <div className="contact-item">
          <h3>电子邮箱</h3>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}>info@xzrobot.com</p>
          <p style={{ fontSize: '16px', color: '#666' }}>24小时内回复</p>
        </div>
        
        <div className="contact-item">
          <h3>公司地址</h3>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}>上海市浦东新区张江高科技园区</p>
          <p style={{ fontSize: '16px', color: '#666' }}>科苑路88号 霞智科技大厦</p>
        </div>
      </div>
      
      {/* 联系表单 */}
      <div style={{ maxWidth: '800px', margin: '60px auto', backgroundColor: '#f8f9fa', padding: '40px', borderRadius: '8px' }}>
        <h2 style={{ marginBottom: '30px', fontSize: '28px', textAlign: 'center' }}>在线咨询</h2>
        <form style={{ display: 'grid', gap: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '16px', fontWeight: '500' }}>姓名</label>
              <input 
                type="text" 
                style={{ 
                  width: '100%', 
                  padding: '12px', 
                  borderRadius: '4px', 
                  border: '1px solid #ddd', 
                  fontSize: '16px' 
                }} 
                placeholder="请输入您的姓名"
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontSize: '16px', fontWeight: '500' }}>电话</label>
              <input 
                type="tel" 
                style={{ 
                  width: '100%', 
                  padding: '12px', 
                  borderRadius: '4px', 
                  border: '1px solid #ddd', 
                  fontSize: '16px' 
                }} 
                placeholder="请输入您的电话"
              />
            </div>
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '16px', fontWeight: '500' }}>电子邮箱</label>
            <input 
              type="email" 
              style={{ 
                width: '100%', 
                padding: '12px', 
                borderRadius: '4px', 
                border: '1px solid #ddd', 
                fontSize: '16px' 
              }} 
              placeholder="请输入您的电子邮箱"
            />
          </div>
          
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '16px', fontWeight: '500' }}>咨询内容</label>
            <textarea 
              rows="6" 
              style={{ 
                width: '100%', 
                padding: '12px', 
                borderRadius: '4px', 
                border: '1px solid #ddd', 
                fontSize: '16px',
                resize: 'vertical' 
              }} 
              placeholder="请输入您的咨询内容"
            ></textarea>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <button 
              type="submit" 
              className="btn" 
              style={{ fontSize: '18px', padding: '12px 40px' }}
            >
              提交咨询
            </button>
          </div>
        </form>
      </div>
      
      {/* 地图 */}
      <div style={{ margin: '60px 0', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3412.963043794446!2d121.61420321534424!3d31.20460288143655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x35b266f5d9e1d7a9%3A0x4f8d2b7f4c3b7f0!2z5byg5LiJ5rW35Y2a55S65rW35Y2a5Lit5b-D!5e0!3m2!1szh-CN!2sus!4v1659345678901!5m2!1szh-CN!2sus" 
          width="100%" 
          height="450" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  )
}

export default Contact