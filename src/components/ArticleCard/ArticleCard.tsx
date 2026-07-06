interface ArticleCardProps {
  author: string;
  date: string;
  title: string;
  description: string;
  reads?: string;
  comments?: string;
  likes?: string;
}

function ArticleCard({ author, date, title, description, reads, comments, likes }: ArticleCardProps) {
  return (
    <div className="bg-white p-4 rounded shadow-sm mb-3">
      <div className="d-flex align-items-center gap-2 mb-2">
        <div className="rounded-circle bg-secondary" style={{ width: '32px', height: '32px' }}></div>
        <div>
          <small className="fw-bold">{author}</small>
          <small className="text-muted ms-2">{date}</small>
        </div>
      </div>
      <h5>{title}</h5>
      <p className="text-muted">{description}</p>
      <div className="d-flex gap-3 text-muted">
        {reads && <small>👁 {reads}</small>}
        {comments && <small>💬 {comments}</small>}
        {likes && <small>❤ {likes}</small>}
      </div>
    </div>
  );
}

export default ArticleCard;