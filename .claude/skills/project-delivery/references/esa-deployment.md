# 阿里云 ESA Pages

仅当用户明确选择阿里云 ESA Pages 时，才执行本模块的预演、上传、部署或回滚。未指定平台时返回[主流程](../SKILL.md)询问并等待选择。

脚本路径相对本技能的 `SKILL.md` 所在目录，工作目录必须是目标前端项目根目录。区分只查、预演、上传版本、部署、回滚。未指定环境时只预演 staging。上传、部署、回滚分别遵循用户授权，生产需明确授权目标项目和版本或提交。不要输出凭证和预览令牌。

## 需求交付

按[主流程](../SKILL.md)交付需求时，使用需求分支的候选提交部署 staging，验证后返回不含令牌的测试链接和访问条件。若只能预演，报告缺少的权限或配置。等待用户明确要求上线并合入 main 后，使用对应的 main 提交发布 production。已有自动部署时只跟踪验证，避免重复上传或发布。

## MCP 与 CLI 的选择

用户指定 MCP 或需要查询云端项目时，先读 [代理接入](mcp-proxy.md)。优先复用已连接且确认支持该 Pages 项目的只读 MCP 工具。仅查询时无需本地构建、项目目录或 esa-cli。用户要求仅用 MCP 时，缺少能力应说明缺项。常规部署保留 esa-cli 的产物上传与版本发布路径。代理不代替 esa-cli 登录。任一渠道写入结果不明时，先查状态，不跨渠道重复写入。

## 发布前

按 [项目交付](../SKILL.md) 确认部署并选择阿里云 ESA Pages 后，才进入发布流程。若推送会触发 GitHub Pages 发布，不执行该推送。

1. 核对 esa-cli --version、esa-cli deploy --help 和 commit --help 支持的参数。缺少 CLI 时报告依赖，可经授权用 npm 安装官方 esa-cli。用本机已登录的账号或 CI 密钥管理器，不在对话中要求粘贴密钥。
2. 检查当前目录唯一的 esa.jsonc 或 esa.toml 中 name、assets.directory、entry，核对账号和云端项目。已有项目缺少配置时先确认绑定，不用 init 新建替代。确认是否已有 Git 自动部署。用 esa-cli deployments list 记录当前环境的活动版本及回滚候选。
3. 检查 git status --short、git rev-parse HEAD、对应 CI 结果和构建产物来源。按锁文件与 package.json 指定命令构建，确认静态目录内有预期入口及资源，排除凭证和非预期文件。无法证明版本归属时不发布。

## 版本与部署

- 预演不执行 commit。需要新版本且已获上传授权时执行 esa-cli commit --environment staging，生产版本显式指定 production。记录返回的版本 ID、环境和提交，隐藏预览令牌。commit 会上传数据。切勿省略环境，默认是生产。
- 版本绑定环境变量快照。不能把 staging 版本直接部署到 production。用已验收的提交和已核对的生产配置生成生产版本。
- 预演示例：python3 scripts/deploy.py my-site staging v123。替换为真实项目和 ESA 版本 ID。核对账号、项目、环境、提交与版本后，获授权才追加 --apply --confirm my-site/staging/v123。脚本仅发布已有版本，确认串只用于防误操作。失败先查询活动版本，禁止盲目重发。
- 回滚使用同一脚本，明确指定同环境的历史已知可用版本。保留原版本，不删除版本。

## 验证与交接

再次查询 deployments list，核对实际活动版本与流量。针对已知环境地址检查 HTTP、关键资源、构建标识，再交给 Playwright 做功能验收。没有版本证据时标注未核实，不能只凭 HTTP 200 判定成功。输出项目、环境、SHA、原版本、目标版本、活动版本、无令牌地址、验证结果和回滚候选。

[官方命令与环境绑定说明](https://github.com/aliyun/alibabacloud-esa-cli/blob/master/docs/Commands_en.md)
