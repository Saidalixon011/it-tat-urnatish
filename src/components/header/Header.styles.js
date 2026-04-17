import styled, { keyframes } from 'styled-components';

// --- ANIMATSIYALAR ---
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const slideLeft = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`;

const modalPopIn = keyframes`
  0% { opacity: 0; transform: scale(0.9) translateY(-20px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
`;

// --- HEADER ASOSIY QISMI ---
export const NavContainer = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  height: 80px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8%;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  z-index: 1001;
  font-family: 'Inter', sans-serif;
  box-sizing: border-box;

  @media (max-width: 800px) {
    height: 70px;
    padding: 0 5%;
  }
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  img {
    height: 55px;
    cursor: pointer;
    transition: transform 0.3s ease;
    &:hover {
      transform: scale(1.05);
    }
  }
`;

export const NavList = styled.ul`
  display: flex;
  list-style: none;
  gap: 35px;
  margin: 0;
  padding: 0;

  @media (max-width: 950px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  text-decoration: none;
  color: ${props => (props.$isActive ? '#4154f1' : '#444')};
  font-weight: 600;
  font-size: 15px;
  position: relative;
  transition: 0.3s;

  &::after {
    content: '';
    position: absolute;
    width: ${props => (props.$isActive ? '100%' : '0')};
    height: 2px;
    bottom: -5px;
    left: 0;
    background: #4154f1;
    transition: 0.3s;
  }

  &:hover {
    color: #4154f1;
    &::after { width: 100%; }
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

export const PhoneNumber = styled.a`
  color: #1e1e1e;
  text-decoration: none;
  font-weight: 700;
  font-size: 16px;
  padding: 8px 12px;
  border-radius: 8px;
  transition: 0.3s;

  &:hover {
    background: #f0f2f5;
    color: #4154f1;
  }

  @media (max-width: 1150px) {
    display: none;
  }
`;

export const RegisterButton = styled.button`
  background: linear-gradient(135deg, #4154f1 0%, #2a3eb1 100%);
  color: #fff;
  border: none;
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(65, 84, 241, 0.25);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(65, 84, 241, 0.35);
  }

  @media (max-width: 450px) {
    padding: 10px 18px;
    font-size: 12px;
  }
`;

export const MenuButton = styled.button`
  display: none;
  background: #f4f6f9;
  color: #1e1e1e;
  border: 1px solid #e0e4e9;
  padding: 10px 20px;
  border-radius: 10px;
  font-weight: 700;
  cursor: pointer;

  @media (max-width: 950px) {
    display: block;
  }
`;

// --- MOBIL MENU (OVERLAY) ---
export const OverlayMenu = styled.div`
  position: fixed;
  top: 0; 
  right: 0;
  width: 100%;
  height: 100vh;
  background: #ffffff;
  z-index: 2000;
  display: ${props => (props.$isOpen ? 'block' : 'none')};
  padding: 100px 8% 40px;
  box-sizing: border-box;
  animation: ${slideLeft} 0.4s cubic-bezier(0.4, 0, 0.2, 1);
`;

export const OverlayContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 40px;

  .menu-section {
    display: flex;
    flex-direction: column;
    gap: 15px;

    .section-label {
      color: #adb5bd;
      font-size: 12px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 2px;
    }

    a {
      text-decoration: none;
      color: #1e1e1e;
      font-size: 32px;
      font-weight: 800;
      transition: 0.3s;
      &:hover {
        color: #4154f1;
        padding-left: 10px;
      }
    }

    .large-text {
      font-size: 28px;
      color: #4154f1;
    }
  }
`;

// --- MODAL DIZAYNI (ENG CHIROYLISI) ---
export const ModalOverlay = styled.div`
  position: fixed;
  top: 0; left: 0; 
  width: 100%; height: 100vh;
  background: rgba(15, 23, 42, 0.7);
  display: flex; 
  justify-content: center; 
  align-items: center;
  z-index: 3000;
  backdrop-filter: blur(8px);
  animation: ${fadeIn} 0.3s ease;
`;

export const ModalContent = styled.div`
  background: #ffffff;
  padding: 50px 40px;
  border-radius: 28px;
  width: 92%;
  max-width: 450px;
  position: relative;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  animation: ${modalPopIn} 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  text-align: center;
  
  h3 { 
    font-size: 28px; 
    color: #1e293b; 
    margin-bottom: 12px; 
    font-weight: 800; 
  }
  p { 
    color: #64748b; 
    margin-bottom: 30px; 
    font-size: 15px;
    line-height: 1.5;
  }
`;

export const ModalInput = styled.input`
  width: 100%;
  padding: 16px 20px;
  margin-bottom: 18px;
  border: 2px solid #f1f5f9;
  background: #f8fafc;
  border-radius: 14px;
  box-sizing: border-box;
  font-size: 16px;
  font-weight: 500;
  transition: 0.3s;

  &:focus {
    border-color: #4154f1;
    background: #fff;
    box-shadow: 0 0 0 4px rgba(65, 84, 241, 0.1);
    outline: none;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 20px; right: 20px;
  background: #f1f5f9;
  border: none;
  width: 44px; height: 44px;
  border-radius: 12px;
  font-size: 28px;
  cursor: pointer;
  color: #64748b;
  display: flex; align-items: center; justify-content: center;
  transition: 0.2s;

  &:hover {
    background: #e2e8f0;
    color: #0f172a;
    transform: rotate(90deg);
  }
`;

export const SubmitBtn = styled.button`
  width: 100%;
  padding: 18px;
  background: linear-gradient(135deg, #4154f1 0%, #3444cc 100%);
  color: white;
  border: none;
  border-radius: 14px;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 10px 15px -3px rgba(65, 84, 241, 0.3);
  transition: 0.3s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 20px -3px rgba(65, 84, 241, 0.4);
  }
`;