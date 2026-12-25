import { useEffect, useState } from 'react';
import { loadComments } from '../../blogIssues';

export default function ArticleComments({ issue }) {
  const [comments, setComments] = useState([]);
  const [status, setStatus] = useState('loading');
  const { number, html_url, locked } = issue;

  useEffect(() => {
    if (status !== 'loading') return;
    let active = true;
    loadComments(number).then(items => {
      if (active) {
        setComments(items);
        setStatus('ready');
      }
    }, () => {
      if (active) setStatus('error');
    });
    return () => { active = false; };
  }, [number, status]);

  return (
    <section className="article-comments" aria-label="文章评论">
      <header>
        <h2>评论{status === 'ready' && `（${comments.length}）`}</h2>
        <a href={locked ? html_url : `${html_url}#new_comment_field`}
           target="_blank" rel="noopener noreferrer">
          {locked ? '在 GitHub 查看讨论' : '在 GitHub 发表评论'}
        </a>
      </header>
      {locked && <p>此讨论已锁定。</p>}
      {status === 'loading' && <p role="status">正在加载评论…</p>}
      {status === 'error' && (
        <p role="alert">评论加载失败。<button onClick={() => setStatus('loading')}>重试</button></p>
      )}
      {status === 'ready' && !comments.length && <p>暂无评论</p>}
      {comments.map(comment => (
        <article key={comment.id}>
          <strong>{comment.user?.login || '已注销用户'}</strong>
          <time dateTime={comment.created_at}>{comment.created_at.slice(0, 10)}</time>
          <p>{comment.body}</p>
        </article>
      ))}
    </section>
  );
}
