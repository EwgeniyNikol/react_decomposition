function Navbar() {
  const links = ['Главная', 'Подписки', 'Новости', 'Статьи', 'Видео', 'Ролики', 'Сохранённое', 'Видеоигры', 'Детям', 'Всё о Дзене'];

  return (
    <nav className="bg-white border-bottom py-2">
      <div className="container">
        <div className="d-flex justify-content-between flex-wrap">
          {links.map((link, i) => (
            <a key={i} href="#" className={`text-decoration-none py-1 ${i === 0 ? 'fw-bold text-dark' : 'text-secondary'}`}>{link}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;