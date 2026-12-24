## ADDED Requirements

### Requirement: 展示文章评论列表
系统 SHALL 在文章详情页底部展示该文章对应 GitHub Issue 的评论列表。每条评论 SHALL 显示评论者头像、用户名、评论内容（支持 Markdown 渲染）和评论时间。

#### Scenario: 文章有评论时正常展示
- **WHEN** 用户进入文章详情页，该文章对应 GitHub Issue 存在评论
- **THEN** 页面底部显示评论区，列出所有评论，每条评论包含头像、用户名、内容和时间

#### Scenario: 文章无评论时显示空状态
- **WHEN** 用户进入文章详情页，该文章对应 GitHub Issue 无评论
- **THEN** 页面底部显示评论区，展示"暂无评论"提示文字

#### Scenario: 评论数据加载中
- **WHEN** 用户进入文章详情页，评论数据正在请求中
- **THEN** 评论区显示加载状态（loading indicator），不展示空状态也不展示评论列表

### Requirement: 提供跳转 GitHub 评论入口
系统 SHALL 在评论区提供"前往 GitHub 评论"链接按钮，点击后在新标签页打开对应 GitHub Issue 页面。

#### Scenario: 点击评论按钮跳转
- **WHEN** 用户点击"前往 GitHub 评论"按钮
- **THEN** 浏览器在新标签页打开对应 GitHub Issue 的页面（`https://github.com/{owner}/{repo}/issues/{number}`）

### Requirement: 评论数据按需加载
系统 SHALL 仅在用户访问文章详情页时加载该文章评论，不在首页或列表页预加载评论数据。

#### Scenario: 进入文章页触发评论加载
- **WHEN** 用户导航至文章详情页
- **THEN** 系统向 GitHub API 发起该文章评论的请求（`/repos/{owner}/{repo}/issues/{number}/comments`）

#### Scenario: 离开文章页不触发加载
- **WHEN** 用户在首页、分类页、标签页浏览
- **THEN** 系统不发起评论数据请求
