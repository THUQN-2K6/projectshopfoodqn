import './product.css'
import React, { useState } from "react";
const productsData = {
  kv: [
    {
      id: 1,
      name: "Thịt trâu gác bếp",
      priceSale: 450000,
      priceOld: 650000,
      img: "https://cdn.pastaxi-manager.onepas.vn/content/uploads/articles/01-DSVM-Ph%C6%B0%C6%A1ng/07.%20%C4%90%E1%BA%B7c%20s%E1%BA%A3n%20T%C3%A2y%20B%E1%BA%AFc/doc-quan-6.jpg",
    },
    {
      id: 2,
      name: "Lạp xưởng gác bếp",
      priceSale: 220000,
      priceOld: 300000,
      img: "https://giochavua.vn/wp-content/uploads/2016/12/lap-xuong-mon-ngon-mua-o-dau.jpg",
    },
    {
      id: 3,
      name: "Thẵng cẩm lai",
      priceSale: 329000,
      priceOld: 595000,
      img: "https://media.baoquangninh.vn/dataimages/201603/original/images853318_Nh_n_th_t____m_t.jpg",
    },
    {
      id: 4,
      name: "Măng Nộm Hoa Ban",
      priceSale: 35000,
      priceOld: 55000,
      img: "https://dulich.laichau.gov.vn/DataFiles/2025/06/Blog/20250619-140147-f8XLkrO8.webp",
    },
        {
      id: 1,
      name: "thịt lợn cắp nách",
      priceSale: 80000,
      priceOld: 115000,
      img: "https://ik.imagekit.io/tvlk/blog/2022/09/dac-san-tay-bac-3.jpg?tr=q-70,c-at_max,w-500,h-300,dpr-2",
    },
    {
      id: 2,
      name: "Nhộng Ong rừng",
      priceSale: 30000,
      priceOld: 55000,
      img: "https://ik.imagekit.io/tvlk/blog/2022/09/dac-san-tay-bac-4.jpg?tr=q-70,c-at_max,w-500,h-300,dpr-2",
    },
    {
      id: 3,
      name: "Cá bống vùi tro",
      priceSale: 100000,
      priceOld: 150000,
      img: "https://ik.imagekit.io/tvlk/blog/2022/09/dac-san-tay-bac-8.jpg?tr=q-70,c-at_max,w-500,h-300,dpr-2",
    },
    {
      id: 4,
      name: "Cháo Ấu Tẩu",
      priceSale: 30000,
      priceOld: 55000,
      img: "https://img.tripi.vn/cdn-cgi/image/width=700,height=700/https://gcs.tripi.vn/public-tripi/tripi-feed/img/485853Hly/anh-mo-ta.png",
    },
  ],
  thucPhamKho: [
    // Danh sách thực phẩm khô
    {
      id: 1,
      name: "đào bích nhị ",
      priceSale: 42000,
      priceOld: 60000,
      img: "https://paoquan.vn/wp-content/uploads/2019/03/7-loai-trai-cay-dac-san-tay-bac-1.jpg",
    },
    {
      id: 2,
      name: "Mận Điều Đỏ",
      priceSale: 32000,
      priceOld: 55000,
      img: "https://cayantraidetrong.com/wp-content/uploads/2021/07/cay-man-hoa-do-3.jpg",
    },
    {
      id: 3,
      name: "Dừa",
      priceSale: 20000,
      priceOld: 25000,
      img: "https://cdn2.fptshop.com.vn/unsafe/Uploads/images/tin-tuc/169275/Originals/1-trai-dua-bao-nhieu-calo-14.jpg",
    },
    {
      id: 4,
      name: "Mận Hậu",
      priceSale: 15000,
      priceOld: 20000,
      img: "https://shoptaybac.com/wp-content/uploads/2024/09/Man-hau-Son-La.png",
    },
       {
      id: 1,
      name: "cam cao phong",
      priceSale: 30000,
      priceOld: 45000,
      img: "https://cdnv2.tgdd.vn/mwg-static/common/Common/hjdfsjkdsll.jpg",
    },
       {
      id: 2,
      name: "táo mèo",
      priceSale: 20000,
      priceOld: 35000,
      img: "https://hoabanfood.com/wp-content/uploads/Tao-Meo-Kho-Tay-Bac-4.jpg",
    },
       {
      id: 3,
      name: "rau ngót tây bắc",
      priceSale: 10000,
      priceOld: 15000,
      img: "https://cayantraidetrong.com/wp-content/uploads/2021/08/cay-rau-bo-ngot-1.jpg",
    },
       {
      id: 4,
      name: "rau cải mèo",
      priceSale: 10000,
      priceOld: 15000,
      img: "https://i.ytimg.com/vi/ujNyrXHdbbw/maxresdefault.jpg",
    },
       
  ],
  uong: [
    // Danh sách rau hữu cơ
    {
      id: 1,
      name: "rượu cần hòa bình",
      priceSale: 90000,
      priceOld: 120000,
      img: "https://amthucxanh.vn/wp-content/uploads/2021/05/ruou-can-tay-bac-4.png",
    },
    {
      id: 2,
      name: "rượu mường đình",
      priceSale: 100000,
      priceOld: 125000,
      img: "https://i.ytimg.com/vi/ruRlfvKhseI/sddefault.jpg",
    },
    {
      id: 3,
      name: "rượu táo mèo",
      priceSale: 85000,
      priceOld: 120000,
      img: "https://gametthienvuong.com/wp-content/uploads/2020/06/r%C6%B0%E1%BB%A3u-t%C3%A1o-m%C3%A8o.jpg",
    },
    {
      id: 4,
      name: "RƯỢU NGÔ MỘC CHÂU",
      priceSale: 95000,
      priceOld: 120000,
      img: "https://mocchaufood.com/uploads/shops/2020_03/ruou-ngo-moc-sa.jpg",
    },
       {
      id: 1,
      name: "Chè Mộc Châu",
      priceSale: 20000,
      priceOld: 35000,
      img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSm40hwGzvNVLE2tVdUKig1OZmpDvR8YGMvunjx_eH9eJPgWiP_xM0FWe-hIVjtA8EhU2UdgFrrqNjA3RoB1PTBgjJAlkr33JzTcErgjXk&usqp=CAc",
    },
       {
      id: 2,
      name: "kem hoa quả ",
      priceSale: 15000,
      priceOld: 25000,
      img: "https://media.tinmoi.vn/2015/08/15/cach-lam-kem-hoa-qua.jpg",
    },
       {
      id: 3,
      name: "sữa chua nếp cẩm mộc châu",
      priceSale: 15000,
      priceOld: 25000,
      img: "https://cdn.nhathuoclongchau.com.vn/unsafe/800x0/filters:quality(95)/https://cms-prod.s3-sgn09.fptcloud.com/1_hu_sua_chua_nep_cam_bao_nhieu_calo_2_01dc36ecd1.jpg",
    },
       {
      id: 4,
      name: "trà xanh",
      priceSale: 10000,
      priceOld: 15000,
      img: "https://suckhoedoisong.qltns.mediacdn.vn/324455921873985536/2024/6/16/photo-1718509109576-17185091100152141216807.jpeg",
    },
  ],
};
function ProductItem({ product }) {
  return (
    <div className="product-item">
      <div className="product-image">
      <img src={product.img} alt={product.name} />
      </div>
      <h3>{product.name}</h3>
      <p>
        <span style={{ color: "rgba(81, 164, 9, 1)" }}>
          {product.priceSale.toLocaleString()}đ
        </span>{" "}
        <span style={{ textDecoration: "line-through", color: "#999" }}>
          {product.priceOld.toLocaleString()}đ
        </span>
      </p>
        <div className="overlay">
          <button className="detail-btn">Chi tiết</button>
      </div>
    </div>
  );
}

function ProductList({ products }) {
  return (
    <div className="product-list">
      {products.map((p) => (
        <ProductItem key={p.id} product={p} />
      ))}
    </div>
  );
}

function ProductTabs() {
  const [activeTab, setActiveTab] = useState("kv");

  const renderTabs = () => {
    const tabs = [
      { key: "kv", label: "Khai vị & Món chính" },
      { key: "thucPhamKho", label: "Rau củ quả" },
      { key: "uong", label: "Tráng miệng & đồ uống" },
    ];

    return (
      <ul className="tabs">
        {tabs.map((tab) => (
          <li
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              cursor: "pointer",
              color: activeTab === tab.key ? "green" : "#000",
              borderBottom: activeTab === tab.key ? "2px solid green" : "none",
              padding: "10px 20px",
            }}
          >
            {tab.label}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div>
      {renderTabs()}
      <ProductList products={productsData[activeTab]} />
    </div>
  );
}
export const Product = () => { 
  return (
    <div className='product'>
        <h1> Các món ăn tiêu biểu của nhà hàng </h1>
        <ProductTabs />
    </div>
  )
}
