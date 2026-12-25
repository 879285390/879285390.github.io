import axios from 'axios';

const endpoint = 'https://api.github.com/repos/879285390/879285390.github.io/issues';
const development = ['requirement', 'bug', 'enhancement'];

export function isArticle(issue) {
  const labels = issue.labels.map(label => label.name.toLowerCase());
  return issue.state === 'open' && !issue.pull_request && labels.includes('blog')
    && !development.some(name => labels.includes(name));
}

export default async function loadArticles() {
  const articles = [];
  for (let page = 1; ; page++) {
    const { data } = await axios.get(endpoint, {
      params: { state: 'open', labels: 'blog', per_page: 100, page }
    });
    articles.push(...data.filter(isArticle));
    if (data.length < 100) return articles;
  }
}

export async function loadComments(number) {
  const comments = [];
  for (let page = 1; ; page++) {
    const { data } = await axios.get(`${endpoint}/${number}/comments`, {
      params: { per_page: 100, page }
    });
    comments.push(...data);
    if (data.length < 100) return comments;
  }
}
