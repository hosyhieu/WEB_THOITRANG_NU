import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  MapPin,
  Search,
  ChevronDown,
  Heart,
  User,
  ShoppingBag,
  Menu,
  X,
} from 'lucide-react';
import './header.css';

const NAV_ITEMS = [
  { id: 'home', label: 'TRANG CHỦ', href: '#' },
  {
    id: 'new',
    label: 'MỚI',
    href: '#moi',
    dropdown: [
      { label: 'Hàng Mới Về Trong Tuần', href: '#new-week', tag: 'New' },
      { label: 'Đầm Thiết Kế Cao Cấp', href: '#silk-dress' },
      { label: 'Áo Kiểu & Sơ Mi Lụa', href: '#silk-blouse' },
      { label: 'Chân Váy & Quần Âu', href: '#skirts' },
    ],
  },
  {
    id: 'collections',
    label: 'BỘ SƯU TẬP',
    href: '#bo-suu-tap',
    dropdown: [
      { label: 'Nàng Thơ Á Đông 2026', href: '#muse-2026', tag: 'Hot' },
      { label: 'Velvet Wine — Thu Đông', href: '#velvet-wine' },
      { label: 'Minimalist Chic Công Sở', href: '#office-chic' },
      { label: 'Dạ Tiệc & Sự Kiện', href: '#evening-gown' },
    ],
  },
  {
    id: 'news',
    label: 'TIN TỨC THỜI TRANG',
    href: '#tin-tuc',
    dropdown: [
      { label: 'Xu Hướng Thời Trang Nữ', href: '#trends' },
      { label: 'Bí Quyết Phối Đồ Thanh Lịch', href: '#styling' },
      { label: 'Lookbook Thương Hiệu', href: '#lookbook' },
    ],
  },
  {
    id: 'help',
    label: 'TRỢ GIÚP',
    href: '#tro-giup',
    dropdown: [
      { label: 'Hướng Dẫn Chọn Size', href: '#size-guide' },
      { label: 'Chính Sách Đổi Trả 15 Ngày', href: '#return-policy' },
      { label: 'Khách Hàng Thân Thiết VIP', href: '#vip' },
      { label: 'Liên Hệ Chăm Sóc Khách Hàng', href: '#contact' },
    ],
  },
  {
    id: 'bestseller',
    label: 'BÁN CHẠY',
    href: '#ban-chay',
    isHighlight: true,
  },
];

/**
 * Icon hộp quà 2 tông màu Đỏ - Vàng sang trọng cho mục BÁN CHẠY
 */
function GiftBoxIcon() {
  return (
    <svg
      className="hh-nav__gift-icon"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Hộp quà màu đỏ */}
      <rect x="3" y="8" width="18" height="4" rx="1" stroke="#E53935" strokeWidth="1.7" fill="#FFF5F5" />
      <path
        d="M5 12V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V12"
        stroke="#E53935"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Ruy băng & nơ màu vàng ánh kim */}
      <path d="M12 8V21" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M12 8H7.5C6.11929 8 5 6.88071 5 5.5C5 4.11929 6.11929 3 7.5 3C10 3 12 8 12 8Z"
        stroke="#F59E0B"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M12 8H16.5C17.8807 8 19 6.88071 19 5.5C19 4.11929 17.8807 3 16.5 3C14 3 12 8 12 8Z"
        stroke="#F59E0B"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header({
  wishlistCount = 0,
  cartCount = 0,
  onSearch,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    // Đo chính xác chiều cao ban đầu của Header để gán bù trừ padding-top cho body
    const syncHeaderOffset = () => {
      if (!headerRef.current) return;
      if (window.innerWidth >= 1024 && !headerRef.current.classList.contains('is-scrolled')) {
        document.documentElement.style.setProperty(
          '--hh-header-offset-desktop',
          `${headerRef.current.offsetHeight}px`
        );
      }
    };

    const updateScrollState = () => {
      const currentScrollY = window.scrollY || window.pageYOffset;

      // Vùng trễ Hysteresis (bật khi > 60px, tắt khi < 20px) + chỉ kích hoạt trên Desktop (>= 1024px)
      if (window.innerWidth < 1024) {
        setIsScrolled(false);
      } else {
        setIsScrolled((prev) => {
          if (!prev && currentScrollY > 60) return true;
          if (prev && currentScrollY < 20) return false;
          return prev;
        });
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    const onResize = () => {
      syncHeaderOffset();
      updateScrollState();
    };

    syncHeaderOffset();
    updateScrollState();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery.trim());
    }
  };

  const toggleSubmenu = (id) => {
    setExpandedMenu((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`hh-header ${isScrolled ? 'is-scrolled' : ''}`}
      >
        <div className="hh-header__container">
          {/* MOBILE LEFT: HAMBURGER (< 1024px) */}
          <div className="hh-mobile-left">
            <button
              type="button"
              className="hh-mobile-icon-btn"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu danh mục"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>

          {/* CỘT TRÁI (DESKTOP) / GIỮA (MOBILE): LOGO */}
          <a href="/" className="hh-logo" aria-label="Hiền Hậu Thời Trang Nữ">
            <span className="hh-logo__text">Hiền Hậu</span>
          </a>

          {/* CỘT GIỮA: CHIA 2 HÀNG NGĂN CÁCH BỞI ĐƯỜNG KẺ MẢNH */}
          <div className="hh-center">
            {/* Hàng trên: Utility Bar */}
            <div className="hh-utility">
              <a href="tel:0905749793" className="hh-utility__item">
                <span className="hh-utility__icon-circle">
                  <Phone size={14} strokeWidth={1.8} />
                </span>
                <span className="hh-utility__label">HOTLINE:</span>
                <span className="hh-utility__phone">090 574 9793</span>
              </a>

              <a href="#he-thong-cua-hang" className="hh-utility__item">
                <span className="hh-utility__icon-circle">
                  <MapPin size={14} strokeWidth={1.8} />
                </span>
                <span className="hh-utility__label">HỆ THỐNG CỬA HÀNG</span>
              </a>

              <form className="hh-search" onSubmit={handleSearchSubmit} role="search">
                <input
                  type="text"
                  className="hh-search__input"
                  placeholder="Tìm sản phẩm..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Tìm sản phẩm"
                />
                <button type="submit" className="hh-search__btn" aria-label="Tìm kiếm">
                  <Search size={17} strokeWidth={1.5} />
                </button>
              </form>
            </div>

            {/* Hàng dưới: Main Navigation */}
            <nav className="hh-nav" aria-label="Danh mục chính">
              <ul className="hh-nav__list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id} className="hh-nav__item">
                    <a
                      href={item.href}
                      className={`hh-nav__link ${
                        item.isHighlight ? 'hh-nav__link--highlight' : ''
                      }`}
                    >
                      {item.isHighlight && <GiftBoxIcon />}
                      <span>{item.label}</span>
                      {item.dropdown && (
                        <ChevronDown
                          size={14}
                          strokeWidth={1.5}
                          className="hh-nav__chevron"
                        />
                      )}
                    </a>

                    {item.dropdown && (
                      <ul className="hh-dropdown">
                        {item.dropdown.map((sub) => (
                          <li key={sub.label}>
                            <a href={sub.href} className="hh-dropdown__link">
                              <span>{sub.label}</span>
                              {sub.tag && (
                                <span className="hh-dropdown__tag">{sub.tag}</span>
                              )}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* CỘT PHẢI: NHÓM ACTION ICONS */}
          <div className="hh-actions">
            <a href="#yeu-thich" className="hh-action">
              <span className="hh-action__circle">
                <Heart size={19} strokeWidth={1.5} />
                <span className="hh-action__badge">{wishlistCount}</span>
              </span>
              <span className="hh-action__label">YÊU THÍCH</span>
            </a>

            <a href="#tai-khoan" className="hh-action">
              <span className="hh-action__circle">
                <User size={19} strokeWidth={1.5} />
              </span>
              <span className="hh-action__label">TÀI KHOẢN</span>
            </a>

            <a href="#gio-hang" className="hh-action">
              <span className="hh-action__circle">
                <ShoppingBag size={19} strokeWidth={1.5} />
                <span className="hh-action__badge">{cartCount}</span>
              </span>
              <span className="hh-action__label">GIỎ HÀNG</span>
            </a>
          </div>

          {/* MOBILE RIGHT: TÌM KIẾM + GIỎ HÀNG (< 1024px) */}
          <div className="hh-mobile-right">
            <button
              type="button"
              className="hh-mobile-icon-btn"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              aria-label="Mở thanh tìm kiếm"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>

            <a
              href="#gio-hang"
              className="hh-mobile-icon-btn hh-mobile-icon-btn--cart"
              aria-label="Giỏ hàng"
            >
              <ShoppingBag size={19} strokeWidth={1.5} />
              <span className="hh-action__badge">{cartCount}</span>
            </a>
          </div>
        </div>

        {/* Thanh tìm kiếm mở rộng trên Mobile */}
        <div
          className={`hh-mobile-search-bar ${mobileSearchOpen ? 'is-open' : ''}`}
        >
          <form className="hh-search" onSubmit={handleSearchSubmit} role="search">
            <input
              type="text"
              className="hh-search__input"
              placeholder="Tìm sản phẩm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="hh-search__btn" aria-label="Tìm kiếm">
              <Search size={17} strokeWidth={1.5} />
            </button>
          </form>
        </div>
      </header>

      {/* MOBILE DRAWER MENU */}
      <div
        className={`hh-drawer-backdrop ${mobileMenuOpen ? 'is-open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <aside
        className={`hh-drawer ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="hh-drawer__header">
          <span className="hh-logo__text" style={{ fontSize: '32px' }}>
            Hiền Hậu
          </span>
          <button
            type="button"
            className="hh-mobile-icon-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Đóng menu"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="hh-drawer__body">
          <ul className="hh-drawer__nav">
            {NAV_ITEMS.map((item) => {
              const isExpanded = expandedMenu === item.id;
              return (
                <li key={item.id} className="hh-drawer__item">
                  <div className="hh-drawer__row">
                    <a
                      href={item.href}
                      className={`hh-drawer__link ${
                        item.isHighlight ? 'hh-drawer__link--highlight' : ''
                      }`}
                      onClick={() => !item.dropdown && setMobileMenuOpen(false)}
                    >
                      {item.isHighlight && <GiftBoxIcon />}
                      <span>{item.label}</span>
                    </a>
                    {item.dropdown && (
                      <button
                        type="button"
                        className="hh-drawer__expand-btn"
                        onClick={() => toggleSubmenu(item.id)}
                        aria-label={`Mở rộng ${item.label}`}
                      >
                        <ChevronDown
                          size={16}
                          strokeWidth={1.5}
                          style={{
                            transform: isExpanded ? 'rotate(180deg)' : 'rotate(0)',
                            transition: 'transform 0.25s ease',
                          }}
                        />
                      </button>
                    )}
                  </div>

                  {item.dropdown && isExpanded && (
                    <ul className="hh-drawer__submenu">
                      {item.dropdown.map((sub) => (
                        <li key={sub.label}>
                          <a
                            href={sub.href}
                            className="hh-drawer__sublink"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {sub.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="hh-drawer__footer">
          <div className="hh-drawer__quick-actions">
            <a href="#yeu-thich" className="hh-drawer__quick-link">
              <Heart size={15} strokeWidth={1.5} />
              <span>Yêu thích ({wishlistCount})</span>
            </a>
            <a href="#tai-khoan" className="hh-drawer__quick-link">
              <User size={15} strokeWidth={1.5} />
              <span>Tài khoản</span>
            </a>
          </div>

          <a href="tel:0905749793" className="hh-utility__item">
            <span className="hh-utility__icon-circle">
              <Phone size={13} strokeWidth={1.8} />
            </span>
            <span className="hh-utility__label">HOTLINE:</span>
            <span className="hh-utility__phone" style={{ fontSize: '14px' }}>
              090 574 9793
            </span>
          </a>

          <a href="#he-thong-cua-hang" className="hh-utility__item">
            <span className="hh-utility__icon-circle">
              <MapPin size={13} strokeWidth={1.8} />
            </span>
            <span className="hh-utility__label">HỆ THỐNG CỬA HÀNG</span>
          </a>
        </div>
      </aside>
    </>
  );
}
