function NewsList() {
  const news = [
    'В Крыму произошло массовое отключение электричества',
    'Российские войска нанесли массированный удар по объектам Украины',
    'Сборная Англии выиграла у команды Мексики и вышла в 1/4 финала ЧМ',
    'Итоги первого месяца топливного кризиса подвели в Нижнем Новгороде',
    'С 1 июля запись на прием в поликлинику ведут по новым правилам',
  ];

  return (
    <div className="bg-white p-3 rounded shadow-sm mb-3">
      <h6 className="fw-bold">Ещё 5 новостей</h6>
      <ul className="list-unstyled mb-0">
        {news.map((item, i) => (
          <li key={i} className="py-1 border-bottom">
            <a href="#" className="text-decoration-none text-dark">{item}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default NewsList;