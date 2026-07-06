function Header() {
  return (
    <header className="bg-white border-bottom p-3">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-4">
          <strong className="fs-4">Дзен-Новости</strong>
          <input type="text" className="form-control form-control-sm" placeholder="Найти" style={{ width: '300px' }} />
        </div>
        <div className="d-flex align-items-center gap-3 text-muted">
          <span>🌤 +22° Нижний Новгород</span>
          <span>$ 77,23</span>
          <span>€ 88,03</span>
          <a href="#" className="text-muted text-decoration-none">🔑 Войти</a>
        </div>
      </div>
    </header>
  );
}

export default Header;