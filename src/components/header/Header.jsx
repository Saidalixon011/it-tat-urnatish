import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css'; 
import * as S from './Header.styles';
import it_tat from './assets/it_tat.png';

const Header = () => {
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "" });

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? 'hidden' : 'auto';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const onlyNums = value.replace(/[^0-9]/g, '');
      if (onlyNums.length <= 9) {
        setFormData((prev) => ({ ...prev, [name]: onlyNums }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.phone.length === 9) {
      toast.success(`Rahmat, ${formData.name}! Tez orada bog'lanamiz.`, {
        position: "top-right",
        autoClose: 3000,
      });
      setFormData({ name: "", phone: "" });
      setIsModalOpen(false);
    } else if (formData.phone.length < 9) {
      toast.error("Telefon raqami 9 ta raqam bo'lishi kerak!");
    }
  };

  return (
    <S.NavContainer>
      <ToastContainer />
      <S.Logo>
        <Link to="/">
          <img src={it_tat} alt="IT TAT Logo" />
        </Link>
      </S.Logo>

      <S.NavList>
        <li><S.NavLink as={Link} to="/" $isActive={location.pathname === '/'}>Bosh sahifa</S.NavLink></li>
        <li><S.NavLink as={Link} to="/kurslar" $isActive={location.pathname === '/kurslar'}>Kurslar</S.NavLink></li>
        <li><S.NavLink as={Link} to="/ustozlar" $isActive={location.pathname === '/ustozlar'}>Ustozlar</S.NavLink></li>
        <li><S.NavLink as={Link} to="/online" $isActive={location.pathname === '/online'}>Online kurslar</S.NavLink></li>
      </S.NavList>

      <S.Actions>
        <S.PhoneNumber href="tel:+998886110440" className="desktop-phone">+998 (88) 611-04-40</S.PhoneNumber>
        <S.RegisterButton onClick={() => setIsModalOpen(true)}>RO'YXATDAN O'TISH</S.RegisterButton>
        <S.MenuButton onClick={toggleMenu}>Menu</S.MenuButton>
      </S.Actions>

      <S.OverlayMenu $isOpen={isMenuOpen}>
        <S.CloseButton style={{ top: '20px', right: '6%' }} onClick={toggleMenu}>&times;</S.CloseButton>
        <S.OverlayContent>
          <div className="menu-section">
            <span className="section-label">Navigatsiya</span>
            <Link to="/" onClick={toggleMenu}>Bosh sahifa</Link>
            <Link to="/kurslar" onClick={toggleMenu}>Kurslar </Link>
            <Link to="/ustozlar" onClick={toggleMenu}>Ustozlar</Link>
            <Link to="/online" onClick={toggleMenu}>Online</Link>
          </div>
        </S.OverlayContent>
      </S.OverlayMenu>

      {isModalOpen && (
        <S.ModalOverlay onClick={() => setIsModalOpen(false)}>
          <S.ModalContent onClick={(e) => e.stopPropagation()}>
            <S.CloseButton onClick={() => setIsModalOpen(false)}>&times;</S.CloseButton>
            <h3>Ro'yxatdan o'tish</h3>
            <p>Ma'lumotlaringizni qoldiring, biz sizga qo'ng'iroq qilamiz.</p>
            
            <form onSubmit={handleSubmit}>
              <S.ModalInput 
                name="name" 
                type="text" 
                placeholder="Ismingiz" 
                value={formData.name} 
                onChange={handleInputChange} 
                required 
              />
              
              {/* Telefon raqami uchun maxsus konteyner */}
              <div style={{ position: 'relative', width: '100%', display: 'flex', alignItems: 'center', marginBottom: '18px' }}>
                <span style={{ 
                  position: 'absolute', 
                  left: '18px', 
                  fontWeight: '600', 
                  color: '#1e293b',
                  fontSize: '16px',
                  pointerEvents: 'none'
                }}>
                  +998
                </span>
                <S.ModalInput 
                  style={{ paddingLeft: '65px', marginBottom: '0' }}
                  name="phone" 
                  type="text" 
                  placeholder="90 123 45 67" 
                  value={formData.phone} 
                  onChange={handleInputChange} 
                  required 
                />
              </div>
              
              <S.SubmitBtn type="submit">Yuborish</S.SubmitBtn>
            </form>
          </S.ModalContent>
        </S.ModalOverlay>
      )}
    </S.NavContainer>
  );
};

export default Header;