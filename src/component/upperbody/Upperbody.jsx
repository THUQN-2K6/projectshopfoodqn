import './upperbody.css';



const Upperbody = () => {
  return (
    <div className='upperbody' >
        <h1>Giới Thiệu</h1>
        <div class="container">
        <div class="sideleft-side">
            <div class="item">
                <div class="icon">
                    {/* <!-- Icon bông cải --> */}
                    <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M8 14L10 9" />
                        <path d="M12 7L14 14" />
                        <path d="M16 11L14 16" />
                    </svg>
                </div>
                <h3>100% Tự Nhiên</h3>
                <p>sản phẩm luôn được lựa chon kĩ lưỡng, an toàn cho sức khỏe.</p>
            </div>
            <div class="item">
                <div class="icon">
                    {/* <!-- Icon trái cây --> */}
                    <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="8" />
                        <path d="M16 16c1 0 3-1 3-3s-2-3-3-3" />
                        <path d="M8 8c-1 0-3 1-3 3s2 3 3 3" />
                    </svg>
                </div>
                <h3>Luôn tươi mới</h3>
                <p>liên tục đổi mới , phát triển từng ngày , để trải nghiệm được trọn vẹn nhất .</p>
            </div>
        </div>

        <div class="center-image">
            <img src="https://gateway.vnpost.vn/prod/minio/bdvn/home/store/goods/474/20230831/alioss_474_2023083114424464218.jpg?x-oss-process=image/resize,m_pad,w_240,h_240" alt="Vegetables" />
            <div class="center-text">
                <span>Ẩm thực</span>
                <span>THU.QN</span>
            </div>
        </div>

        <div class="sideright-side">
            <div class="item">
                <div class="icon">
                    {/* <!-- Icon sản phẩm --> */}
                    <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="5" y="7" width="14" height="10" rx="2" ry="2" />
                        <line x1="12" y1="7" x2="12" y2="17" />
                        <path d="M8 7V5h8v2" />
                    </svg>
                </div>
                <h3>Đa dạng món ăn</h3>
                <p>rất nhiều món ăn độc đáo , cuốn hút , đặc sản của vùng miền tây bắc.</p>
            </div>
            <div class="item">
                <div class="icon">
                    {/* icon bông cải */}
                    <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 2L15 8l6 1-4.5 4 1 6-5.5-3-5.5 3 1-6L3 9l6-1 3-6z" />
                    </svg>
                </div>
                <h3>Chất lượng phục vụ cao</h3>
                <p>Chúng tôi quan tâm đến những gì mà khách hàng yêu cầu, với giá trị tốt nhất .</p>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Upperbody