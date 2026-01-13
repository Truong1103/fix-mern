import axios from 'axios';
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock, FaAddressCard, FaPhone, FaEnvelope } from 'react-icons/fa';
import '../Css/Signup.css'; 

const Signup = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [formState, setFormState] = useState({
    txtUsername: '',
    txtPassword: '',
    txtName: '',
    txtPhone: '',
    txtEmail: '',
    isHoveringSignup: false,
    isHoveringActive: false
  });

  // Add 3D effect based on mouse movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      
      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      
      // Calculate distance from center
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Calculate normalized position (-1 to 1)
      const x = (e.clientX - centerX) / (window.innerWidth / 2);
      const y = (e.clientY - centerY) / (window.innerHeight / 2);
      
      setMousePosition({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Generate particles in the left panel
  const renderParticles = () => {
    const particles = [];
    for (let i = 0; i < 15; i++) {
      const style = {
        '--n': i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        width: `${Math.random() * 8 + 2}px`,
        height: `${Math.random() * 8 + 2}px`,
      };
      particles.push(<div key={i} className="particle" style={style}></div>);
    }
    return particles;
  };

  const handleInputChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleMouseEnterSignup = () => setFormState({ ...formState, isHoveringSignup: true });
  const handleMouseLeaveSignup = () => setFormState({ ...formState, isHoveringSignup: false });

  const handleMouseEnterActive = () => setFormState({ ...formState, isHoveringActive: true });
  const handleMouseLeaveActive = () => setFormState({ ...formState, isHoveringActive: false });

  const btnSignupClick = (e) => {
    e.preventDefault();
    const { txtUsername, txtPassword, txtName, txtPhone, txtEmail } = formState;

    if (txtUsername && txtPassword && txtName && txtPhone && txtEmail) {
      const account = { 
        username: txtUsername, 
        password: txtPassword, 
        name: txtName, 
        phone: txtPhone, 
        email: txtEmail 
      };
      apiSignup(account);
    } else {
      alert('Please input username, password, name, phone, and email');
    }
  };

  const apiSignup = (account) => {
    axios.post('/api/customer/signup', account)
      .then((res) => {
        alert(res.data.message);
        if (res.data.success) {
          navigate('/active'); // Redirect to Active page
        }
      })
      .catch((error) => {
        console.error('There was an error signing up:', error);
      });
  };

  const handleActiveClick = () => {
    navigate('/active'); // Direct navigation to /active
  };

  return (
    <div className="body-signup">
      {/* Replace video with CSS gradient background */}
      <div 
        ref={containerRef}
        className="container-signup"
        style={{
          transform: `perspective(1000px) rotateX(${mousePosition.y * -5}deg) rotateY(${mousePosition.x * 5}deg)`
        }}
      >
        <div className="left-panel">
          <h1>Welcome to Website ShoppingOnline</h1>
          <p>
            Hãy khám phá các danh mục sản phẩm đa dạng của chúng tôi, từ thời trang, điện tử, gia dụng, đến mỹ phẩm và nhiều hơn nữa. 
            Đừng quên đăng ký tài khoản để nhận ngay những ưu đãi đặc biệt và cập nhật những chương trình khuyến mãi hấp dẫn.
          </p>
          <div className="particles">
            {renderParticles()}
          </div>
        </div>
        <div className="right-panel">
          <h2 className="header-signup">ĐĂNG KÝ</h2>
          <form className="form-signup">
            {[
              { icon: FaUser, placeholder: 'Username', name: 'txtUsername', type: 'text' },
              { icon: FaLock, placeholder: 'Password', name: 'txtPassword', type: 'password' },
              { icon: FaAddressCard, placeholder: 'Name', name: 'txtName', type: 'text' },
              { icon: FaPhone, placeholder: 'Phone', name: 'txtPhone', type: 'tel' },
              { icon: FaEnvelope, placeholder: 'Email', name: 'txtEmail', type: 'email' },
            ].map((field, idx) => (
              <div key={idx} className="inputGroup-signup">
                <span className="icon-signup"><field.icon /></span>
                <input
                  type={field.type}
                  name={field.name}
                  value={formState[field.name]}
                  onChange={handleInputChange}
                  placeholder={field.placeholder}
                  className="input-signup"
                />
              </div>
            ))}
            <div className="buttonGroup-signup">
              <button
                type="submit"
                onClick={btnSignupClick}
                className="submitButton-signup"
                onMouseEnter={handleMouseEnterSignup}
                onMouseLeave={handleMouseLeaveSignup}
              >
                Đăng Ký Ngay
              </button>
              {/* Active button removed from here */}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;