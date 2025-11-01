import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AVAILABLE_LANGUAGES, useLanguage } from '../context/LanguageContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const NAV_ITEMS = [
  { to: '/', labels: { vi: 'Trang chủ', en: 'Home' }, end: true },
  { to: '/tao-tour', labels: { vi: 'Tour', en: 'Tours' } },
  { to: '/di-chuyen', labels: { vi: 'Di chuyển', en: 'Transport' } },
  { to: '/luu-tru', labels: { vi: 'Lưu trú', en: 'Stay' } },
];

function Header() {
  const { language, setLanguage } = useLanguage();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [...NAV_ITEMS];

  if (currentUser) {
    if (currentUser.role === 'admin') {
      navItems.push({ to: '/admin', labels: { vi: 'Quản trị', en: 'Admin' } });
    } else {
      navItems.push({ to: '/tai-khoan', labels: { vi: 'Tài khoản', en: 'Account' } });
    }
  }

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
    closeMenu();
  };

  const renderAuthLinks = () => {
    if (currentUser) {
      return (
        <div className="auth-links">
          <span className="auth-name">{currentUser.name}</span>
          <button type="button" className="auth-button" onClick={handleLogout}>
            {language === 'vi' ? 'Đăng xuất' : 'Log out'}
          </button>
        </div>
      );
    }

    return (
      <div className="auth-links">
        <NavLink to="/dang-nhap" className="auth-button" onClick={closeMenu}>
          {language === 'vi' ? 'Đăng nhập' : 'Sign in'}
        </NavLink>
        <NavLink to="/dang-ky" className="auth-button primary" onClick={closeMenu}>
          {language === 'vi' ? 'Đăng ký' : 'Sign up'}
        </NavLink>
      </div>
    );
  };

  const toggleLabel =
    language === 'vi'
      ? isMenuOpen
        ? 'Đóng menu'
        : 'Mở menu'
      : isMenuOpen
        ? 'Close menu'
        : 'Open menu';

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="brand-group">
          <div className="language-switch language-switch--compact">
            {AVAILABLE_LANGUAGES.map(({ code, label }) => (
              <button
                type="button"
                key={code}
                className={code === language ? 'active' : undefined}
                onClick={() => setLanguage(code)}
              >
                {label}
              </button>
            ))}
          </div>
          <Link className="logo" to="/" onClick={closeMenu}>
            <img src="/anh/27Sep24 Simon  Free Upload  -3.png" alt="Logo SEVEN TRAVEL" />
            <h3>SEVEN TRAVEL</h3>
          </Link>
        </div>

        <button
          type="button"
          className={`site-header__toggle${isMenuOpen ? ' is-active' : ''}`}
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={toggleLabel}
        >
          <span aria-hidden="true">{isMenuOpen ? 'Close' : 'Menu'}</span>
        </button>

        <nav id="primary-navigation" className={isMenuOpen ? 'is-open' : undefined}>
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => (isActive ? 'active' : undefined)}
                  end={item.end}
                  onClick={closeMenu}
                >
                  {item.labels[language]}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="nav-mobile-only">{renderAuthLinks()}</div>
        </nav>

        <div className="header-actions nav-desktop-only">{renderAuthLinks()}</div>
      </div>

      <button
        type="button"
        className={`site-header__overlay${isMenuOpen ? ' is-active' : ''}`}
        onClick={closeMenu}
        tabIndex={isMenuOpen ? 0 : -1}
      >
        <span className="sr-only">{language === 'vi' ? 'Đóng menu' : 'Close menu'}</span>
      </button>
    </header>
  );
}

export default Header;
