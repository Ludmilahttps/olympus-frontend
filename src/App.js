import React, { useState } from 'react';
import './App.css';
import LoginModal from './components/LoginModal';
import RegisterModal from './components/RegisterModal';

function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const openLoginModal = () => {
    setIsLoginModalOpen(true);
    setIsRegisterModalOpen(false); // Close register modal if open
  };

  const closeLoginModal = () => {
    setIsLoginModalOpen(false);
  };

  const openRegisterModal = () => {
    setIsRegisterModalOpen(true);
    setIsLoginModalOpen(false); // Close login modal if open
  };

  const closeRegisterModal = () => {
    setIsRegisterModalOpen(false);
  };

  const handleSwitchToRegister = () => {
    openRegisterModal();
  };

  const handleSwitchToLogin = () => {
    openLoginModal();
  };

  const handleNewsletterSubscribe = async (e) => {
    e.preventDefault();
    setNewsletterMessage('');
    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await response.json();
      if (response.ok) {
        setNewsletterMessage(data.message);
        setNewsletterEmail('');
      } else {
        setNewsletterMessage(data.message || 'Erro ao se inscrever na newsletter.');
      }
    } catch (error) {
      setNewsletterMessage('Erro de rede ou servidor.');
      console.error('Newsletter subscription error:', error);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="logo">Olympus</div>
        <nav className="main-nav">
          <button className="login-btn" onClick={openLoginModal}>Login</button>
          <button className="signup-btn" onClick={openRegisterModal}>Cadastre-se</button>
        </nav>
      </header>

      <main>
        <section className="hero-section">
          <h1>Olympus: O Futuro do Trabalho Flexível Está Chegando.</h1>
          <p>Conectando você aos espaços de trabalho ideais para sua produtividade e colaboração. Prepare-se para elevar sua experiência de trabalho.</p>
          <div className="cta-buttons">
            <button className="create-account-btn" onClick={openRegisterModal}>Criar Conta</button>
            <button className="login-btn" onClick={openLoginModal}>Login</button>
          </div>
          <form className="newsletter-form" onSubmit={handleNewsletterSubscribe}>
            <input
              type="email"
              placeholder="Seu e-mail para a newsletter"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
            />
            <button type="submit" className="subscribe-btn">Inscrever-se</button>
            {newsletterMessage && <p className="newsletter-message">{newsletterMessage}</p>}
          </form>
        </section>

        <section className="about-section">
          <h2>O que é Olympus?</h2>
          <p>A dificuldade de profissionais remotos/híbridos encontrarem espaços de trabalho adequados e a necessidade de proprietários de espaços compartilhados divulgarem e gerenciarem seus estabelecimentos. Nossa plataforma online conecta esses dois públicos, oferecendo pesquisa personalizada, informações detalhadas, sistema de avaliação e ferramentas de networking/colaboração.</p>
        </section>
      </main>

      <footer className="App-footer">
        <p>© 2025 Olympus. Todos os direitos reservados.</p>
        <div className="social-links">
          {/* Ícones de redes sociais */}
          <span>Instagram</span>
          <span>LinkedIn</span>
          <span>Twitter/X</span>
          <span>Facebook</span>
        </div>
      </footer>

      <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} onSwitchToRegister={handleSwitchToRegister} />
      <RegisterModal isOpen={isRegisterModalOpen} onClose={closeRegisterModal} onSwitchToLogin={handleSwitchToLogin} />
    </div>
  );
}

export default App;


