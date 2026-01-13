import React from 'react';

const Footer = () => {
  // Inline styles
  const styles = {
    footerContainer: {
      backgroundColor: '#f8f9fa',
      padding: '40px 0 20px 0',
      borderTop: '1px solid #e5e5e5',
      fontFamily: 'Roboto, sans-serif',
      color: '#333',
      fontSize: '14px',
      width: '100%'
    },
    footerContent: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      padding: '0 20px'
    },
    footerSection: {
      flex: '1',
      minWidth: '250px',
      marginBottom: '30px',
      paddingRight: '20px'
    },
    footerTitle: {
      color: '#dc3545',
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '20px'
    },
    footerList: {
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    footerItem: {
      marginBottom: '12px',
      transition: 'color 0.3s ease'
    },
    footerLink: {
      color: '#333',
      textDecoration: 'none',
      transition: 'color 0.3s ease'
    },
    contactInfo: {
      marginBottom: '8px',
      display: 'flex',
      alignItems: 'flex-start'
    },
    phoneLabel: {
      fontWeight: 'bold',
      marginRight: '5px'
    },
    phoneLink: {
      color: '#007bff',
      textDecoration: 'none',
      fontWeight: 'bold'
    },
    timeInfo: {
      color: '#666',
      fontSize: '13px',
      marginLeft: '5px'
    },
    partnersSection: {
      marginTop: '15px'
    },
    partnerIcons: {
      display: 'flex',
      gap: '10px',
      marginTop: '10px'
    },
    partnerIcon: {
      height: '30px',
      width: 'auto'
    },
    copyright: {
      borderTop: '1px solid #e5e5e5',
      paddingTop: '20px',
      marginTop: '20px',
      textAlign: 'center',
      fontSize: '12px',
      color: '#666',
      width: '100%'
    }
  };

  return (
    <footer style={styles.footerContainer}>
      <div style={styles.footerContent}>
        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>Hỗ trợ khách hàng</h3>
          <ul style={styles.footerList}>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Khách hàng doanh nghiệp (B2B)
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Danh sách cửa hàng
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Mua hàng trả góp
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Tra cứu điểm thành viên
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Tuyển dụng mới nhất
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Hướng dẫn mua hàng Online
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Trung tâm bảo hành Apple tại Việt Nam
              </a>
            </li>
          </ul>
        </div>

        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>Chính sách</h3>
          <ul style={styles.footerList}>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Chính sách bảo hành
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Chính sách đổi trả
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Chính sách bán hàng
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Chính sách bảo mật
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Chính sách sử dụng
              </a>
            </li>
            <li style={styles.footerItem}>
              <a href="#" style={styles.footerLink} onMouseOver={e => e.target.style.color = '#dc3545'} onMouseOut={e => e.target.style.color = '#333'}>
                Chính sách kiểm hàng
              </a>
            </li>
          </ul>
        </div>

        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>Liên hệ</h3>
          <div style={styles.contactInfo}>
            <span style={styles.phoneLabel}>Mua ngay:</span>
            <a href="tel:1800.6018" style={styles.phoneLink}>1800.6018</a>
            <span style={styles.timeInfo}>(07:30 – 21:30)</span>
          </div>
          <div style={styles.contactInfo}>
            <span style={styles.phoneLabel}>Kỹ thuật:</span>
            <a href="tel:1800.6729" style={styles.phoneLink}>1800.6729</a>
            <span style={styles.timeInfo}>(08:30 – 21:30)</span>
          </div>
          <div style={styles.contactInfo}>
            <span style={styles.phoneLabel}>Bảo hành:</span>
            <a href="tel:1800.6729" style={styles.phoneLink}>1800.6729</a>
            <span style={styles.timeInfo}>(09:00 – 21:00)</span>
          </div>
          <div style={styles.contactInfo}>
            <span style={styles.phoneLabel}>Góp ý:</span>
            <a href="tel:1800.6306" style={styles.phoneLink}>1800.6306</a>
            <span style={styles.timeInfo}>(08:30 – 21:30)</span>
          </div>

          <div style={styles.partnersSection}>
            <h4 style={{ ...styles.footerTitle, fontSize: '16px', marginTop: '20px', marginBottom: '10px' }}>Đối tác TechZone Store</h4>
            <div style={styles.partnerIcons}>
              <img src="https://didongviet.vn/svg/statics/vertu.svg" alt="VETTU" style={styles.partnerIcon} />
              <img src="https://didongviet.vn/svg/statics/vdd.svg" alt="VNG Gaming" style={styles.partnerIcon} />
            </div>
          </div>
        </div>
      </div>

      <div style={styles.copyright}>
        <p>Công Ty TNHH Công Nghệ TechZone - 77 Trần Quang Khải, P. Tân Định, Quận 1, TP. Hồ Chí Minh. Mã số doanh nghiệp: 0312193244, nơi cấp: Sở kế hoạch và đầu tư thành phố Hồ Chí Minh</p>
        <p>MST: 0312732474. Chủ sở hữu: Nguyễn Hữu Trưởng - Điện thoại: 0348 177 164 (miễn phí) - Email: nguyenhuutruong1103@gmail.com - Bản quyền thuộc về TechZone.</p>
      </div>
    </footer>
  );
};

export default Footer;