import './home.css';
import Header from '../component/header/Header';
import Navbar from '../component/navbar/Navbar';
import { useState } from 'react';
import Upperbody from '../component/upperbody/Upperbody';
import { Product } from '../component/product/Product';

const slides = [
  {
    title: " Âm thực miền tây bắc",
    description: "đam đà trong từng gia vị  , mặn mà trong từng món ăn",
    background: "url('https://60skhampha.com/wp-content/uploads/2025/04/nha-hang-do-an-viet-ngon-tai-ha-noi-goi-ten-am-thuc-van-ho-2b-hoa-lu-1-768x511-1.jpg')"
  },
  {
    title: "Tinh hoa ẩm thực Việt",
    description: "Tốt cho sức khỏe, nâng tầm cuộc sống",
    background: "url('https://thongtindoingoai.laichau.gov.vn/Files/SoTTTT/Users/62/2018/Thang10/20181021_183812.jpg')"
  },
  {
    title: "Đâm đà hương vị Việt",
    description: "Mang hương vị Việt đến mọi nhà",
    background: "url('https://luhanhvietnam.com.vn/du-lich/vnt_upload/news/02_2023/nha-hang-tay-ba-o-ha-noi-.jpg')"
  }
];

const Home = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const currentSlide = slides[currentSlideIndex];

  const handleDotClick = (index) => {
    setCurrentSlideIndex(index);
  };

  return (
    <div className='home'>
      <div 
        className='home-banner-container' // Đổi tên class để rõ ràng hơn
        style={{ backgroundImage: currentSlide.background }}
      >
        <Header />
        <Navbar />
        <section className='slide-content'> {/* Đổi tên class cho nội dung slide */}
          <h1 id="banner-title">{currentSlide.title}</h1>
          <p id="banner-description">{currentSlide.description}</p>
        </section>
        <div className="slider-dots" role="tablist" aria-label="Điều hướng slider">
          {slides.map((_, index) => (
            <button
              key={index}
              className={index === currentSlideIndex ? 'active' : ''}
              aria-label={`Trang slide ${index + 1}`}
              onClick={() => handleDotClick(index)}
            ></button>
          ))}
        </div>
      </div>
      <div>
        <Upperbody />
      </div>
      <div>
        <Product />
      </div>
    </div>
  );
};

export default Home;