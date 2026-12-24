## Context

博客基于 React + Redux + GitHub Issues 构建。文章数据来自 GitHub Issues API，每篇文章对应一个 Issue，以 `issue.number` 作为文章标识符。现有数据流：`fetchIssues` action → axios → GitHub Issues API → Redux store（单一 `issues` reducer）→ 组件消费。

评论数据天然存储在 GitHub Issues Comments 中（`/repos/{owner}/{repo}/issues/{number}/comments`），与现有架构高度契合，无需引入新的后端或第三方服务。

## Goals / Non-Goals

**Goals:**
- 在文章页底部展示该文章对应 GitHub Issue 的评论列表
- 复用现有 axios + Redux 模式管理评论数据
- 提供"去 GitHub 评论"跳转链接，让用户可以发表评论

**Non-Goals:**
- 不在博客内直接提交评论（需要 OAuth，复杂度过高）
- 不实现点赞 / 表情 Reaction 功能
- 不做评论分页（单篇文章评论量有限）
- 不缓存评论数据到本地存储

## Decisions

### 决策 1：评论数据独立 Reducer，不合并进 issues

**选择**：新增独立 `comments` reducer，`state.comments[issueNumber]` 存储各文章的评论。

**理由**：现有 `issues` reducer 管理文章列表，结构已稳定。将评论数据混入会增加复杂度，且文章列表与评论的生命周期不同（文章列表全局加载一次，评论按需加载）。

**备选方案**：在每个 issue 对象中挂载 `comments` 字段 → 会导致 `issues` reducer 需要感知评论 action，耦合度高，放弃。

### 决策 2：按需加载（进入文章页时加载当前文章评论）

**选择**：在 `ArticlePage` 的 `useEffect` 中，获取到当前文章 `issue.number` 后，dispatch `fetchComments(number)`。

**理由**：评论只在文章详情页使用，无需在首页预加载，节省 API 调用次数（GitHub API 有速率限制）。

**备选方案**：在文章列表加载时批量预取所有评论 → 浪费配额，放弃。

### 决策 3：写评论跳转 GitHub，不内嵌表单

**选择**：展示"前往 GitHub 评论"按钮，链接至 `https://github.com/{owner}/{repo}/issues/{number}`。

**理由**：内嵌评论表单需要 GitHub OAuth 授权流程，工程量大且需要后端支持。跳转方案零后端依赖，对博客这类个人项目完全够用。

## Risks / Trade-offs

- **GitHub API 速率限制** → 未认证请求限制 60次/小时。评论加载为按需触发，通常不会超限。若需要，后续可加入 token 认证。
- **评论为空时的 UX** → 若该 issue 无评论，需展示友好的空状态提示，而非空白区域。
- **issue 与文章对应关系** → 已假设每篇文章的 `issue.number` 直接用于 API 请求，与现有 `useParams` 取到的 `number` 一致，无需额外映射。

## Migration Plan

1. 新增 constants → 新增 action → 新增 reducer → 注册到 store → 新增组件 → 修改 `articlePage.js` 引入组件
2. 无数据迁移，无破坏性变更，可随时回滚（仅删除新增文件和组件引用即可）
