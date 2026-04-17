import styled, { createGlobalStyle, keyframes } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Plus Jakarta Sans', sans-serif;
  }
  body {
    background-color: #ffffff;
    overflow-x: hidden;
    color: #1a202c;
    width: 100%;
    -webkit-font-smoothing: antialiased;
  }
  img {
    max-width: 100%;
    height: auto;
    display: block;
  }
`;

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const SectionTitle = styled.h2`
  font-size: clamp(28px, 5vw, 42px);
  font-weight: 800;
  color: ${props => props.$white ? '#fff' : '#1a237e'};
  text-align: center;
  margin-bottom: clamp(40px, 8vw, 70px);
  line-height: 1.2;
  letter-spacing: -1px;
`;

// --- 1. Hero Section ---
export const HeroSection = styled.section`
  padding: clamp(80px, 12vw, 120px) 6% 60px;
  text-align: center;
  max-width: 1440px;
  margin: 0 auto;
`;

export const HeroTitle = styled.h1`
  font-size: clamp(32px, 7vw, 60px);
  color: #1a237e;
  max-width: 1100px;
  margin: 0 auto clamp(40px, 8vw, 80px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -2px;
  span { color: #4154f1; }
`;

export const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 0.9fr 1.1fr;
  gap: 25px;
  @media (max-width: 1150px) { grid-template-columns: 1fr 1fr; }
  @media (max-width: 800px) { grid-template-columns: 1fr; }
`;

export const HeroCard = styled.div`
  /* Ko'k fonli kartalar uchun gradient, oq fonli rasm kartasi uchun shunchaki oq fon */
  background: ${props => props.$blue ? 'linear-gradient(135deg, #4154f1 0%, #2a3bc2 100%)' : '#ffffff'};
  border-radius: 35px;
  padding: clamp(25px, 4vw, 45px);
  color: ${props => props.$blue ? '#fff' : '#1a237e'};
  text-align: left;
  display: flex;
  flex-direction: column;
  justify-content: ${props => props.$blue ? 'space-between' : 'center'};
  align-items: center;
  min-height: 450px;
  
  /* Soyani olib tashlash sharti: faqat ko'k bo'lmagan kartalar uchun soyaning qiymatini none qilamiz */
  box-shadow: ${props => props.$blue ? '0 20px 40px rgba(65, 84, 243, 0.25)' : 'none'};
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);

  &:hover { transform: translateY(-8px); }

  .salom {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    
    img {
        /* Inline width:"800px" olib tashlandi, endi CSS orqali boshqariladi */
        width: 100%; /* Kartani to'ldirib turishi uchun */
        height: 100%;
        object-fit: contain; /* Rasm proporsiyasini buzmasdan sig'dirish uchun */
        border-radius: 20px;
    }
  }

  .course-list {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 15px;
    div {
      background: rgba(255, 255, 255, 0.15);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      padding: 16px 20px;
      border-radius: 20px;
      font-weight: 700;
      transition: 0.3s;
      cursor: pointer;
      &:hover { background: #fff; color: #4154f1; transform: translateX(10px); }
    }
  }

  p {
    font-size: clamp(20px, 3vw, 26px);
    font-weight: 700;
    line-height: 1.3;
  }

  button {
    background: #fff;
    border: none;
    color: #4154f1;
    padding: 20px;
    border-radius: 20px;
    font-size: 17px;
    font-weight: 800;
    cursor: pointer;
    box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    transition: 0.3s;
    &:hover { transform: scale(1.03); box-shadow: 0 15px 30px rgba(0,0,0,0.15); }
  }
`;

// --- 2. Features Section ---
export const FeaturesSection = styled.section`
  padding: 100px 6%;
`;

export const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  @media (max-width: 1200px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 600px) { grid-template-columns: 1fr; }
`;

export const FeatureCard = styled.div`
  background: #fff;
  padding: 50px 35px;
  border-radius: 35px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.04);
  border: 1px solid #f1f5f9;
  transition: 0.4s ease;
  &:hover { transform: translateY(-12px); border-color: #4154f1; box-shadow: 0 30px 60px rgba(65, 84, 241, 0.1); }
  
  .icon-box {
    width: 65px; height: 65px; background: #f0f3ff; border-radius: 20px;
    margin-bottom: 30px; display: flex; align-items: center; justify-content: center; 
    color: #4154f1; font-size: 28px;
  }
  h3 { font-size: 22px; color: #1a237e; margin-bottom: 18px; font-weight: 800; }
  p { font-size: 15px; color: #64748b; line-height: 1.7; }
`;

// --- 3. Format Section ---
export const FormatSection = styled.section`
  background: #4154f1;
  padding: 120px 6%;
`;

export const FormatGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 35px;
  max-width: 1400px;
  margin: 0 auto;
  @media (max-width: 1000px) { grid-template-columns: 1fr; }
`;

export const FormatCard = styled.div`
  background: #fff;
  border-radius: 45px;
  padding: clamp(35px, 5vw, 60px);
  display: flex;
  align-items: center;
  gap: 30px;
  
  .text-content {
    flex: 1;
    h3 { color: #4154f1; font-size: 32px; margin-bottom: 20px; font-weight: 900; letter-spacing: -1px; }
    p { color: #475569; font-size: 16px; line-height: 1.8; font-weight: 500; }
  }
  
  img { width: 220px; filter: drop-shadow(0 15px 30px rgba(0,0,0,0.1)); }

  @media (max-width: 550px) {
    flex-direction: column; text-align: center;
    img { width: 160px; order: 2; }
    .text-content { order: 1; }
  }
`;

// --- 4. Courses Section ---
export const CoursesSection = styled.section`
  background: #4154f1;
  padding: 0 6% 120px;
`;

export const CourseGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 35px;
  @media (max-width: 1100px) { grid-template-columns: 1fr 1fr; }
  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;

export const CourseCard = styled.div`
  background: #fff;
  border-radius: 40px;
  padding: 50px;
  min-height: 500px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 15px 40px rgba(0,0,0,0.15);
  transition: 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  &:hover { transform: translateY(-15px); box-shadow: 0 40px 80px rgba(0,0,0,0.3); }
  
  .top { 
    display: flex; justify-content: space-between; align-items: center;
    span { font-weight: 800; color: #4154f1; font-size: 20px; }
  }
  
  .badge { 
    background: #f0f3ff; color: #4154f1; 
    padding: 10px 22px; border-radius: 15px; font-size: 14px; font-weight: 800;
  }

  h3 { font-size: 42px; color: #1a237e; margin: 30px 0 20px; font-weight: 900; letter-spacing: -2px; }
  
  .ai-badge {
    background: linear-gradient(90deg, #7000ff, #ff00d4);
    color: white; padding: 8px 18px; border-radius: 12px; 
    font-size: 13px; font-weight: 700; width: fit-content;
  }

  p { color: #64748b; font-size: 16px; line-height: 1.7; flex-grow: 1; }

  .arrow {
    width: 65px; height: 65px; border: 2.5px solid #4154f1; border-radius: 22px;
    display: flex; align-items: center; justify-content: center; 
    color: #4154f1; font-size: 28px; transition: 0.3s;
    margin-top: 30px; margin-left: auto;
  }
  &:hover .arrow { background: #4154f1; color: #fff; transform: rotate(-45deg); }
`;

// --- 5. Coworking Section ---
export const CoworkingSection = styled.section`
  padding: 120px 6%;
`;

export const Gallery = styled.div`
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 25px;
  margin-top: 50px;
  img { width: 100%; border-radius: 40px; object-fit: cover; height: 100%; min-height: 300px; box-shadow: 0 20px 40px rgba(0,0,0,0.08); }
  .side { display: grid; gap: 25px; }
  @media (max-width: 850px) { grid-template-columns: 1fr; }
`;

// --- 6. Partners Section ---
export const PartnersSection = styled.section`
  padding: 100px 6%;
  text-align: center;
`;

export const PartnersGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: clamp(40px, 10vw, 80px);
  margin-top: 60px;
  img { height: 50px; opacity: 0.4; transition: 0.4s; &:hover { opacity: 1; transform: scale(1.15); filter: grayscale(0); } }
`;

// --- 7. Map Section ---
export const MapSection = styled.section`
  padding: 100px 6%;
`;

export const MapFlex = styled.div`
  display: flex;
  gap: 40px;
  background: #f8fafc;
  padding: 30px;
  border-radius: 50px;
  @media (max-width: 1000px) { flex-direction: column-reverse; }
`;

export const MapWrapper = styled.div`
  flex: 2;
  height: 550px;
  border-radius: 35px;
  overflow: hidden;
  box-shadow: 0 25px 50px rgba(0,0,0,0.08);
`;

export const ContactInfoCard = styled.div`
  flex: 1;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  h3 { color: #4154f1; font-size: 36px; margin-bottom: 20px; font-weight: 900; letter-spacing: -1px; }
  p { color: #475569; font-size: 18px; line-height: 1.6; margin-bottom: 30px; }
  .label { font-weight: 800; color: #94a3b8; font-size: 13px; text-transform: uppercase; letter-spacing: 2px; }
  .value { color: #1a237e; font-size: 24px; font-weight: 800; margin-top: 8px; }
`;

// --- 8. Registration Section ---
export const RegisterSection = styled.section`
  background: #4154f1;
  padding: 120px 6%;
`;

export const RegisterContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1300px;
  margin: 0 auto;
  gap: 60px;
  @media (max-width: 1000px) { flex-direction: column; }
`;

export const TagsSide = styled.div`
  flex: 1;
  position: relative;
  height: 450px;
  @media (max-width: 1000px) { display: none; }
`;

export const Tag = styled.div`
  position: absolute;
  background: ${props => props.$white ? '#fff' : 'rgba(255, 255, 255, 0.12)'};
  color: ${props => props.$white ? '#4154f1' : '#fff'};
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 18px 35px;
  border-radius: 60px;
  font-weight: 800;
  white-space: nowrap;
  box-shadow: 0 15px 30px rgba(0,0,0,0.1);
  transform: rotate(${props => props.$deg || '0'}deg);
  top: ${props => props.$top};
  left: ${props => props.$left};
`;

export const FormCard = styled.div`
  flex: 0.9;
  width: 100%;
  max-width: 550px;
  background: rgba(255, 255, 255, 0.08);
  padding: 60px;
  border-radius: 50px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  h3 { font-size: 40px; margin-bottom: 20px; font-weight: 900; letter-spacing: -1px; }
  p { font-size: 18px; margin-bottom: 40px; opacity: 0.9; }
  input {
    width: 100%; padding: 22px; margin-bottom: 20px; border-radius: 20px; 
    border: 1px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.1);
    color: #fff; font-size: 17px; outline: none; transition: 0.3s;
    &::placeholder { color: rgba(255,255,255,0.6); }
    &:focus { border-color: #fff; background: rgba(255,255,255,0.2); }
  }
  
  /* Telefon kiritish joyi uchun maxsus o'zgartirish */
  .phone-input-wrapper {
    display: flex;
    align-items: center;
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 20px;
    margin-bottom: 20px;
    padding-left: 20px;
    
    .prefix {
        color: rgba(255,255,255,0.7);
        font-weight: 600;
        font-size: 17px;
    }
    
    input {
        background: transparent !important;
        border: none !important;
        margin-bottom: 0 !important;
        padding-left: 10px;
    }
    
    &:focus-within {
        border-color: #fff;
        background: rgba(255,255,255,0.2);
    }
  }

  button {
    width: 100%; padding: 22px; border-radius: 20px; background: #fff; 
    color: #4154f1; border: none; font-size: 19px; font-weight: 800; 
    cursor: pointer; transition: 0.4s;
    &:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.2); }
  }
`;

// --- 9. FAQ Section ---
export const FAQSection = styled.section`
  padding: 120px 6%;
  display: flex;
  align-items: center;
  gap: 80px;
  @media (max-width: 1000px) { flex-direction: column; }
`;

export const FAQContent = styled.div`
  flex: 1.2;
  width: 100%;
`;

export const FAQItem = styled.div`
  margin-bottom: 20px;
  border-radius: 25px;
  background: #f8fafc;
  border: 1px solid #f1f5f9;
  transition: 0.3s;
  &:hover { border-color: #4154f1; background: #fff; }
`;

export const FAQHeader = styled.div`
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  font-weight: 800;
  font-size: 19px;
  color: #1a237e;
`;

export const FAQBody = styled.div`
  padding: ${props => props.$isOpen ? '0 30px 30px' : '0 30px'};
  max-height: ${props => props.$isOpen ? '500px' : '0'};
  opacity: ${props => props.$isOpen ? '1' : '0'};
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  color: #64748b;
  line-height: 1.8;
  font-size: 16px;
`;

// --- 10. Footer ---
export const Footer = styled.footer`
  background: #4154f1;
  padding: 100px 6% 50px;
  color: white;
`;

export const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 0.8fr 0.8fr 1.5fr;
  gap: 50px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  padding-bottom: 60px;
  @media (max-width: 1100px) { grid-template-columns: 1fr 1fr; }
  @media (max-width: 600px) { grid-template-columns: 1fr; text-align: center; }
`;

export const FooterCol = styled.div`
  h4 { margin-bottom: 35px; font-size: 18px; font-weight: 800; text-transform: uppercase; letter-spacing: 2px; color: rgba(255,255,255,0.7); }
  ul { list-style: none; }
  li { margin-bottom: 18px; opacity: 0.8; cursor: pointer; transition: 0.3s; font-weight: 600; &:hover { opacity: 1; padding-left: 8px; color: #fff; } }
  .desc { line-height: 1.8; opacity: 0.9; font-size: 16px; }
  .contact-item { display: block; margin-bottom: 12px; font-weight: 800; font-size: 22px; }
  .socials { 
    display: flex; gap: 15px; margin-top: 30px; 
    @media (max-width: 600px) { justify-content: center; }
    button { 
      width: 55px; height: 55px; border-radius: 12px; border: 2px solid rgba(255,255,255,0.2); 
      background: transparent; color: white; cursor: pointer; transition: 0.3s;
      &:hover { background: #fff; color: #4154f1; transform: translateY(-5px); }
    }
  }
`;

export const Copyright = styled.div`
  text-align: center; margin-top: 40px; font-size: 15px; opacity: 0.6; font-weight: 500;
`;

// --- Modal Section ---
export const ModalOverlay = styled.div`
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(15, 23, 42, 0.9); backdrop-filter: blur(12px);
  display: flex; justify-content: center; align-items: center; z-index: 9999; padding: 20px;
`;

export const ModalContent = styled.div`
  background: white;
  width: 100%;
  max-width: 650px;
  padding: 60px;
  border-radius: 50px;
  position: relative;
  animation: ${fadeIn} 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  h2 { font-size: 42px; color: #1a237e; margin-bottom: 25px; font-weight: 900; letter-spacing: -1px; }
  .modal-info-row { display: flex; gap: 40px; margin-bottom: 30px; border-bottom: 2px solid #f1f5f9; padding-bottom: 25px; }
  .modal-text { font-size: 17px; line-height: 1.8; color: #64748b; margin-bottom: 40px; }
  .modal-btn { 
    width: 100%; padding: 22px; background: #4154f1; color: white; border: none; 
    border-radius: 22px; font-size: 19px; font-weight: 800; cursor: pointer; transition: 0.3s;
    &:hover { background: #3444cc; transform: translateY(-3px); box-shadow: 0 15px 30px rgba(65, 84, 241, 0.3); }
  }
`;

export const CloseButton = styled.button`
  position: absolute; top: 30px; right: 30px;
  background: #f1f5f9; border: none; width: 50px; height: 50px;
  border-radius: 50%; font-size: 24px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: 0.3s;
  &:hover { background: #e2e8f0; transform: rotate(90deg); }
`;