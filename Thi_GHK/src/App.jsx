import { useState } from 'react'
import './App.css'

function App() {
  const menu_trai = [
    { ten_mon: "Cà phê sữa", gia_tien: "25k" },
    { ten_mon: "Cà phê muối", gia_tien: "25k" },
    { ten_mon: "Cà phê sữa dừa", gia_tien: "25k" },
    { ten_mon: "Cà phê sữa Sài Gòn", gia_tien: "25k" },
    { ten_mon: "Cà phê đen", gia_tien: "20k" },
  ];

  const menu_phai = [
    { ten_mon: "Cà phê Expresso", gia_tien: "35k" },
    { ten_mon: "Cà phê Mocha", gia_tien: "35k" },
    { ten_mon: "Cà phê Capuchino", gia_tien: "35k" },
    { ten_mon: "Cà phê Latte", gia_tien: "35k" },
    { ten_mon: "Cà phê IceCream Latte", gia_tien: "40k" },
  ];

  const MenuItem = ({ name, price }) => (
    <div className="do_uong">
      <span className="ten_mon">{name}</span>
      <span className="duong_ke_cham"></span>
      <span className="gia_mon">{price}</span>
    </div>
  );

  return (
    <div className="container">
      <header className="danh_sach_menu">
        <div className="logo">
          <img src="../src/assets/logo.png"/>
          <img src="../src/assets/banner.png"/>
        </div>
        <ul className="nut">
          <li>Trang Chủ</li>
          <li>Giới Thiệu</li>
          <li>Thực Đơn</li>
          <li>Tin Tức</li>
          <li>Liên Hệ</li>
          <li>Đặt Bàn</li>
        </ul>
      </header>

      <section className="hinh_anh">
        <div className="anh_trai">
          <img src="../src/assets/anh-cafe-1.png" alt="Cafe 1"/>
        </div>
        <div className="nhom_anh_phai">
          <div className="anh_phai">
            <img src="../src/assets/anh-cafe-2.png" alt="Cafe 2" />
          </div>
          <div className="anh_phai">
            <img src="../src/assets/anh-cafe-3.png" alt="Cafe 3" />
          </div>
        </div>
      </section>

      <section className="Menu">
        <div className="noi_dung_menu">
          <h1 className="tieu_de_menu">Menu</h1>
          <div className="menu_grid">
            <div className="menu_column">
              {menu_trai.map((item, index) => (
                <MenuItem key={index} name={item.ten_mon} price={item.gia_tien} />
              ))}
            </div>
            <div className="menu_column">
              {menu_phai.map((item, index) => (
                <MenuItem key={index} name={item.ten_mon} price={item.gia_tien} />
              ))}
            </div>
          </div>
          <button className="btn_xem_them">Xem thêm Menu</button>
        </div>
      </section>

      <section className="tin_tuc">
        <div className="card_tin">
          <img src="../src/assets/ca-phe-che-bien.jpg" />
          <div className="chu">
            <h3 className="tieu_de">Chế biến cà phê</h3>
            <p className="noi_dung">
              Cà phê sạch là cà phê nguyên chất không pha trộn thêm bất kỳ loại bột, phụ gia nào.
            </p>
          </div>
        </div>
        <div className="card_tin">
          <img src="../src/assets/cafe-hien-nay.jpg"/>
          <div className="chu">
            <h3 className="tieu_de">Cà phê phổ biến được ưa chuộng ở VN</h3>
            <p className="noi_dung">
              Điểm danh 20 loại cà phê phổ biến được ưa chuộng tại Việt Nam.
            </p>
          </div>
        </div>
      </section>
      
      <footer className="footer">
        <div className="footer_brand">
          <img src="../src/assets/logo.png" className="footer-logo" alt="Logo" />
          <h2 className="tieu_de_footer">NGUYỄN THẢO UYÊN</h2>
        </div>
        
        <div className="thong_tin">

          <div className="footer_col">
            <h3 className="tieu_de_col">KẾT NỐI VỚI CHÚNG TÔI</h3>
            <p className="noi_dung_footer">
              Chúng tôi mong muốn tạo nên hương vị thức uống tuyệt vời nhất. Là điểm đến đầu tiên dành cho các bạn khi muốn thưởng thức trọn vẹn một tách Coffee.
            </p>
            <div className="icon">
              <a href="#"><img src="../src/assets/facebook.svg" alt="FB"/></a>
              <a href="#"><img src="../src/assets/instagram.svg" alt="IG"/></a>
              <a href="#"><img src="../src/assets/tiktok.svg" alt="TT"/></a>
              <a href="#"><img src="../src/assets/twitter.svg" alt="TK"/></a>
              <a href="#"><img src="../src/assets/youtube.svg" alt="TW"/></a>
            </div>
          </div>

          <div className="footer_col">
            <h3 className="tieu_de_col">LIÊN HỆ</h3>
            <div className="cot_lien_he">
              <img src="../src/assets/house.svg" alt="Address"/> 
              <span>88 Lê Quý Đôn</span>
            </div>
            <div className="cot_lien_he">
              <img src="../src/assets/phone.svg" alt="Phone"/> 
              <span>0325585267</span>
            </div>
            <div className="cot_lien_he">
              <img src="../src/assets/email.svg" alt="Email"/> 
              <span>ntuyen.k24tt@kontum.udn.vn</span>
            </div>
            <div className="cot_lien_he">
              <img src="../src/assets/facebook.svg" alt="Facebook"/> 
              <span>fb.com/uyennguyenthao644</span>
            </div>
          </div>

          <div className="footer_col">
            <h3>CHÍNH SÁCH</h3>
            <ul className="footer_links">
              <li><a href="#">Trang chủ</a></li>       
              <li><a href="#">Giới thiệu</a></li>    
              <li><a href="#">Thực đơn</a></li>
              <li><a href="#">Tin tức</a></li> 
              <li><a href="#">Liên hệ</a></li>  
              <li><a href="#">Đặt bàn</a></li>     
        
            </ul>
          </div>
        </div>
        <div className="dat_ban_footer">
           <button className="nut_dat_ban">
              ĐẶT BÀN <img src="../src/assets/calendar.png" className="Calendar" />
           </button>
        </div>
      </footer>
    </div>
  );
}

export default App;