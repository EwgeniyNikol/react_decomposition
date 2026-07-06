import Header from './components/Header/Header';
import Navbar from './components/Navbar/Navbar';
import NewsBlock from './components/NewsBlock/NewsBlock';
import NewsList from './components/NewsList/NewsList';
import ArticleCard from './components/ArticleCard/ArticleCard';
import Footer from './components/Footer/Footer';

function App() {
  const articles = [
    {
      author: 'Игровой крейн',
      date: '2 дня назад',
      title: 'Топ фильмов 2026 года, которые можно посмотреть в идеальном качестве',
      description: 'Всем привет. 2026 год уже перевалил за экватор...',
      reads: '42,3 тыс читали',
    },
    {
      author: 'Пикабу',
      date: '2 недели',
      title: 'Работодатели Рязань',
      description: 'Месяц назад моя должность попала под сокращение...',
      reads: '1287',
      comments: '508',
      likes: '27,7 тыс',
    },
    {
      author: 'Сделай сам',
      date: '3 мес',
      title: '13 сортов, которые не заметят дождь, ветер и холод: моя система ранних томатов',
      description: 'Многие считают, что получить урожай томатов в июне — это лотерея...',
      reads: '94',
      comments: '8',
      likes: '9787',
    },
    {
      author: 'Логос',
      date: '1 мес',
      title: 'АРГБ Барышева: непризнанный шедевр окопной войны',
      description: 'В истории вооружений неоднократно возникали разработки...',
      reads: '1420',
      comments: '58',
      likes: '76,4 тыс',
    },
  ];

  return (
    <div>
      <Header />
      <Navbar />
      <div className="container mt-4">
        <div className="row">
          <div className="col-md-8">
            <NewsBlock />
            <NewsList />
            {articles.map((article, i) => (
              <ArticleCard key={i} {...article} />
            ))}
          </div>
          <div className="col-md-4">
            <div className="bg-white p-3 rounded shadow-sm mb-3">
              <h6 className="fw-bold">Популярные темы</h6>
              <ul className="list-unstyled mb-0">
                <li className="py-1 d-flex justify-content-between">
                  <a href="#" className="text-decoration-none">⚽ Спорт</a>
                  <small className="text-muted">12K</small>
                </li>
                <li className="py-1 d-flex justify-content-between">
                  <a href="#" className="text-decoration-none">📈 Экономика</a>
                  <small className="text-muted">8K</small>
                </li>
                <li className="py-1 d-flex justify-content-between">
                  <a href="#" className="text-decoration-none">💻 Технологии</a>
                  <small className="text-muted">15K</small>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;