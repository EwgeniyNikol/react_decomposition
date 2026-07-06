function NewsBlock() {
  return (
    <div className="bg-white p-4 mb-3 rounded shadow-sm">
      <div className="row">
        <div className="col-md-8">
          <h5>В Челябинской области сообщили о пролете украинских беспилотников</h5>
          <p className="text-muted">ФАС возбудила дела против продавцов бензина и дизеля в трёх регионах</p>
        </div>
        <div className="col-md-4 bg-secondary rounded" style={{ minHeight: '120px' }}></div>
      </div>
    </div>
  );
}

export default NewsBlock;