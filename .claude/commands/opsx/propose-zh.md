---
name: "OPSX: 提案"
description: 提出新变更 - 一步完成创建并生成所有产出物
category: 工作流
tags: [workflow, artifacts, experimental]
---

提出新变更 - 一步完成创建变更并生成所有产出物。

我将创建包含以下产出物的变更：
- proposal.md（是什么 & 为什么）
- design.md（如何实现）
- tasks.md（实施步骤）

准备好实施后，运行 /opsx:apply

---

**输入**：`/opsx:propose` 后面的参数是变更名称（kebab-case 格式），或者是用户想要构建的内容描述。

**步骤**

1. **如果没有提供输入，询问用户想要构建什么**

   使用 **AskUserQuestion 工具**（开放式问题，无预设选项）提问：
   > "你想做什么变更？请描述你想构建或修复的内容。"

   根据描述推导出 kebab-case 名称（例如："添加用户认证" → `add-user-auth`）。

   **重要**：在理解用户想要构建的内容之前，不得继续进行。

2. **创建变更目录**
   ```bash
   openspec new change "<name>"
   ```
   这将在 `openspec/changes/<name>/` 路径下创建一个脚手架变更，包含 `.openspec.yaml`。

3. **获取产出物构建顺序**
   ```bash
   openspec status --change "<name>" --json
   ```
   解析 JSON 以获取：
   - `applyRequires`：实施前所需的产出物 ID 数组（例如 `["tasks"]`）
   - `artifacts`：所有产出物的列表，包含其状态和依赖关系

4. **按顺序创建产出物，直到可以应用**

   使用 **TodoWrite 工具** 追踪各产出物的进度。

   按依赖顺序遍历产出物（无待处理依赖的产出物优先）：

   a. **对于每个状态为 `ready`（依赖已满足）的产出物**：
      - 获取指令：
        ```bash
        openspec instructions <artifact-id> --change "<name>" --json
        ```
      - 指令 JSON 包含：
        - `context`：项目背景（对你的约束条件 - 不得包含在输出中）
        - `rules`：产出物特定规则（对你的约束条件 - 不得包含在输出中）
        - `template`：输出文件使用的结构
        - `instruction`：此产出物类型的 schema 专项指导
        - `outputPath`：产出物的写入路径
        - `dependencies`：已完成的产出物，供参考上下文
      - 读取已完成的依赖文件作为上下文
      - 以 `template` 为结构创建产出物文件
      - 将 `context` 和 `rules` 作为约束条件 - 但不得将其复制到文件中
      - 显示简短进度："已创建 <artifact-id>"

   b. **持续执行，直到所有 `applyRequires` 产出物完成**
      - 创建每个产出物后，重新运行 `openspec status --change "<name>" --json`
      - 检查 `applyRequires` 中的每个产出物 ID 在 artifacts 数组中是否都有 `status: "done"`
      - 当所有 `applyRequires` 产出物完成后停止

   c. **如果某个产出物需要用户输入**（上下文不清晰）：
      - 使用 **AskUserQuestion 工具** 进行澄清
      - 然后继续创建

5. **显示最终状态**
   ```bash
   openspec status --change "<name>"
   ```

**输出**

完成所有产出物后，进行总结：
- 变更名称和位置
- 已创建的产出物列表及简要描述
- 就绪状态："所有产出物已创建！准备好实施了。"
- 提示："运行 `/opsx:apply` 开始实施。"

**产出物创建指南**

- 遵循每种产出物类型 `openspec instructions` 中的 `instruction` 字段
- schema 定义了每个产出物应包含的内容 - 请严格遵循
- 创建新产出物前先读取依赖产出物以获取上下文
- 以 `template` 为输出文件结构 - 填写其各个章节
- **重要**：`context` 和 `rules` 是对**你**的约束条件，不是文件内容
  - 不得将 `<context>`、`<rules>`、`<project_context>` 块复制到产出物中
  - 这些用于指导你的写作，但不应出现在输出中

**防护措施**
- 创建实施所需的**所有**产出物（由 schema 的 `apply.requires` 定义）
- 创建新产出物前始终读取依赖产出物
- 如果上下文严重不清晰，询问用户 - 但优先做出合理决策以保持推进势头
- 如果同名变更已存在，询问用户是否要继续该变更或创建新变更
- 写入每个产出物文件后验证其存在，再继续下一个
