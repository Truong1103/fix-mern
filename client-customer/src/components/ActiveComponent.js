import React, { Component } from 'react';
import axios from 'axios';
import { FaIdBadge, FaKey } from 'react-icons/fa';
import '../Css/Active.css'; // Import file CSS

class Active extends Component {
  constructor(props) {
    super(props);
    this.state = {
      txtID: '',
      txtToken: ''
    };
  }

  render() {
    return (
      <div className="body-active"> 
        <div className="container-active"> 
          <h2 className="header-active">XÁC THỰC TÀI KHOẢN</h2> 
          <form className="form-active"> 
            <div className="inputGroup-active"> 
              <span className="icon-active"><FaIdBadge /></span> 
              <input
                type="text"
                value={this.state.txtID}
                onChange={(e) => { this.setState({ txtID: e.target.value }) }}
                placeholder="ID"
                className="input-active" 
              />
            </div>
            <div className="inputGroup-active"> 
              <span className="icon-active"><FaKey /></span> 
              <input
                type="text"
                value={this.state.txtToken}
                onChange={(e) => { this.setState({ txtToken: e.target.value }) }}
                placeholder="Token"
                className="input-active" 
              />
            </div>
            <input
              type="submit"
              value="Xác thực ngay"
              onClick={(e) => this.btnActiveClick(e)}
              className="submitButton-active" 
            />
          </form>
        </div>
      </div>
    );
  }

  // Event handler
  btnActiveClick = (e) => {
    e.preventDefault();
    const { txtID, txtToken } = this.state;
    if (txtID && txtToken) {
      this.apiActive(txtID, txtToken);
    } else {
      alert('Please input ID and Token');
    }
  };

// API call
apiActive = (id, token) => {
  const body = { id, token };
  axios.post('/api/customer/active', body)
    .then((res) => {
      const result = res.data;
      if (result) {
        alert('Xác thực thành công! Bạn sẽ được chuyển về trang chủ sau 5 giây.');
        setTimeout(() => {
          window.location.href = '/';
        }, 5000);
      } else {
        alert('Xác thực thất bại! Vui lòng kiểm tra lại.');
      }
    })
    .catch((error) => {
      console.error('API Error:', error);
      alert('Lỗi xảy ra khi xác thực tài khoản.');
    });
};

}

export default Active;
