import './header.css';

const Header = () => {
  return (
    <
header className="header flex justify-between items-center p-4 bg-white shadow-md">
      {/* Left */}
      <div className="header-left flex gap-4">
        <a href="tel:0123456789" className="contact-item flex items-center gap-2 text-gray-700">
          <i className="fa-solid fa-phone"></i> 0123.456.789
        </a>
        <a href="mailto:contact@demo.com" className="contact-item flex items-center gap-2 text-gray-700">
          <i className="fas fa-envelope"></i> thudz@demo.com
        </a>
        <a href="#" className="contact-item flex items-center gap-2 text-gray-700">
          <i className="far fa-clock"></i> Mở cửa từ 8:00 - 22:00
        </a>
      </div>
        <div className='searchbar'>
         <input type="text" placeholder='Tìm kiếm...' className='p-1rounded'/>
          <button className='text-white'>
            <i class="fas fa-search"></i>
          </button>
          </div>
      {/* Right */}
      <div className="header-right flex gap-6">
        <a href="#" className="contact-item right">
          Đăng ký
        </a>
        <a href="#" className="contact-item right">
          Thực đơn
        </a>
        |
        <a href="#" className="item right ">
         <i class="fas fa-shopping-cart"></i>
        </a>
      </div>
    </header>
  );
};

export default Header;