## Why

博客目前缺乏读者互动机制，用户阅读文章后无法表达反馈。项目 TodoList 中已列出"评论功能"作为待实现功能，现在是实现读者评价能力的时机，以提升博客的互动性和用户粘性。

## What Changes

- 在文章页底部新增评论区组件，展示文章评论列表
- 通过 GitHub Issues Comments API 读取与文章关联的 issue 评论数据
- 支持跳转到 GitHub 对应 issue 页面进行评论（利用现有 GitHub Issues 数据源，无需额外后端）
- 在 Redux store 中新增评论数据的状态管理
- 新增获取评论数据的 action 和 reducer

## Capabilities

### New Capabilities

- `article-comments`: 文章评论展示能力 —— 在文章页底部渲染评论列表，包含评论者头像、用户名、评论内容、评论时间；提供"前往 GitHub 评论"的跳转链接

### Modified Capabilities

（无现有规格层面的行为变更）

## Impact

- **组件**：新增 `src/js/components/article/ArticleComments.js`，修改 `articlePage.js` 引入评论组件
- **Actions**：`src/js/actions/index.js` 新增 `fetchComments` action
- **Reducers**：`src/js/reducers/index.js` 新增 `comments` 状态切片
- **API**：调用 GitHub REST API `/repos/{owner}/{repo}/issues/{issue_number}/comments`
- **依赖**：无新增外部依赖（复用现有 GitHub API 调用模式）
