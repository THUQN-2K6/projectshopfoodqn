import './navbar.css'

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className="navbar-logo">   
      </div>
     
      <div className="navbar-links">
        <ul className='navbar-menu'>
          <li><a href="#">Trang chủ</a></li>
          <li><a href="#">Giới thiệu</a></li>
          <li><a href="#">Thực đơn</a></li>
          <li><a href="#">Đặt bàn</a></li>
          <li><a href="#">Liên hệ</a></li>
        </ul>  
      </div>
    </div>
  )
}

export default Navbar