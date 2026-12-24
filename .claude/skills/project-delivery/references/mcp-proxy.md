# ESA Pages 与 OpenAPI MCP Server

1. 先检查当前客户端已连接的 MCP 服务和工具清单。已可用时无需另启代理。仅配置或预演时不要启动代理、创建 OAuth 应用或部署。
2. 本地接入需要通用阿里云 CLI 3.5.0 以上（含），通过 `aliyun version` 和 `aliyun utils mcp-proxy --help` 核实。确认指定 profile 和 OpenAPI 门户中已开通的目标 MCP Server。CLI 身份用于查询或创建 RAM OAuth 应用，授权登录身份决定可访问的服务。缺权限时按官方最小权限补齐，不输出密钥。
3. 如已授权启动及其可能涉及的 OAuth 应用创建，在本机前台执行 `aliyun utils mcp-proxy --host 127.0.0.1 --port 8088`。首次需用户在浏览器完成 OAuth。保持进程运行。仅监听回环地址，端口冲突先查占用，换端口须匹配回调地址。
4. 选启动输出中目标服务器的完整 MCP 地址（形如 `http://127.0.0.1:8088/accounts/.../mcp`），客户端使用 Streamable HTTP。不可只填端口根地址或照抄示意路径。不要将真实地址、授权链接或令牌写进仓库。代理启动不等于客户端已连接。
5. 枚举工具并检查输入输出契约。按目标账号、项目和环境查询活动版本与流量，返回脱敏结果及证据。GetRoutine 等边缘函数接口不能直接假定适用于 Pages。无匹配工具时报告缺项，允许 CLI 时可改用 `esa-cli deployments list`。不能把认证失败解释成项目不存在。
6. 代理负责认证和转发，不执行任意 shell。当前集成以 MCP 只读核查为主。发布走主文档的环境、版本和授权检查。不要把其他云产品的部署接口当作 ESA Pages 接口。

[阿里云代理配置](https://help.aliyun.com/zh/cli/use-aliyun-mcp-proxy-agent-openapi-mcp-server) · [ESA API 目录](https://help.aliyun.com/zh/edge-security-acceleration/esa/api-esa-2024-09-10-overview)
