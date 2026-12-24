---
name: openspec-propose
description: Propose a new change with all artifacts generated in one step. Use when the user wants to quickly describe what they want to build and get a complete proposal with design, specs, and tasks ready for implementation.
license: MIT
compatibility: Requires openspec CLI.
metadata:
  author: openspec
  version: "1.0"
  generatedBy: "1.2.0"
---

Propose a new change - create the change and generate all artifacts in one step.

I'll create a change with artifacts:
- proposal.md (what & why)
- design.md (how)
- tasks.md (implementation steps)

When ready to implement, run /opsx:apply

---

**Input**: The user's request should include a change name (kebab-case) OR a description of what they want to build.

**Steps**

1. **If no clear input provided, ask what they want to build**

   Use the **AskUserQuestion tool** (open-ended, no preset options) to ask:
   > "What change do you want to work on? Describe what you want to build or fix."

   From their description, derive a kebab-case name (e.g., "add user authentication" → `add-user-auth`).

   **IMPORTANT**: Do NOT proceed without understanding what the user wants to build.

2. **Create the change directory**
   ```bash
   openspec new change "<name>"
   ```
   This creates a scaffolded change at `openspec/changes/<name>/` with `.openspec.yaml`.

3. **Get the artifact build order**
   ```bash
   openspec status --change "<name>" --json
   ```
   Parse the JSON to get:
   - `applyRequires`: array of artifact IDs needed before implementation (e.g., `["tasks"]`)
   - `artifacts`: list of all artifacts with their status and dependencies

4. **Create artifacts in sequence until apply-ready**

   Use the **TodoWrite tool** to track progress through the artifacts.

   Loop through artifacts in dependency order (artifacts with no pending dependencies first):

   a. **For each artifact that is `ready` (dependencies satisfied)**:
      - Get instructions:
        ```bash
        openspec instructions <artifact-id> --change "<name>" --json
        ```
      - The instructions JSON includes:
        - `context`: Project background (constraints for you - do NOT include in output)
        - `rules`: Artifact-specific rules (constraints for you - do NOT include in output)
        - `template`: The structure to use for your output file
        - `instruction`: Schema-specific guidance for this artifact type
        - `outputPath`: Where to write the artifact
        - `dependencies`: Completed artifacts to read for context
      - Read any completed dependency files for context
      - Create the artifact file using `template` as the structure
      - Apply `context` and `rules` as constraints - but do NOT copy them into the file
      - Show brief progress: "Created <artifact-id>"

   b. **Continue until all `applyRequires` artifacts are complete**
      - After creating each artifact, re-run `openspec status --change "<name>" --json`
      - Check if every artifact ID in `applyRequires` has `status: "done"` in the artifacts array
      - Stop when all `applyRequires` artifacts are done

   c. **If an artifact requires user input** (unclear context):
      - Use **AskUserQuestion tool** to clarify
      - Then continue with creation

5. **Show final status**
   ```bash
   openspec status --change "<name>"
   ```

**Output**

After completing all artifacts, summarize:
- Change name and location
- List of artifacts created with brief descriptions
- What's ready: "All artifacts created! Ready for implementation."
- Prompt: "Run `/opsx:apply` or ask me to implement to start working on the tasks."

**Artifact Creation Guidelines**

- Follow the `instruction` field from `openspec instructions` for each artifact type
- The schema defines what each artifact should contain - follow it
- Read dependency artifacts for context before creating new ones
- Use `template` as the structure for your output file - fill in its sections
- **IMPORTANT**: `context` and `rules` are constraints for YOU, not content for the file
  - Do NOT copy `<context>`, `<rules>`, `<project_context>` blocks into the artifact
  - These guide what you write, but should never appear in the output

**Guardrails**
- Create ALL artifacts needed for implementation (as defined by schema's `apply.requires`)
- Always read dependency artifacts before creating a new one
- If context is critically unclear, ask the user - but prefer making reasonable decisions to keep momentum
- If a change with that name already exists, ask if user wants to continue it or create a new one
- Verify each artifact file exists after writing before proceeding to next

---

# 中文翻译

提出新变更——一步完成创建变更并生成所有产出物。

我将创建一个包含以下产出物的变更：
- proposal.md（做什么 & 为什么）
- design.md（怎么做）
- tasks.md（实现步骤）

准备好实现时，运行 /opsx:apply

---

**输入**：用户的请求应包含一个变更名称（kebab-case 格式）或对想要构建的内容的描述。

**步骤**

1. **如果没有明确的输入，询问他们想构建什么**

   使用 **AskUserQuestion 工具**（开放式，无预设选项）询问：
   > "你想做什么变更？描述你想构建或修复的内容。"

   从他们的描述中推导出 kebab-case 名称（例如 "添加用户认证" → `add-user-auth`）。

   **重要**：在理解用户想构建什么之前，不要继续。

2. **创建变更目录**
   ```bash
   openspec new change "<名称>"
   ```
   这会在 `openspec/changes/<名称>/` 创建脚手架变更，包含 `.openspec.yaml`。

3. **获取产出物构建顺序**
   ```bash
   openspec status --change "<名称>" --json
   ```
   解析 JSON 以获取：
   - `applyRequires`：实现前所需的产出物 ID 数组（例如 `["tasks"]`）
   - `artifacts`：所有产出物列表及其状态和依赖关系

4. **按顺序创建产出物，直到可以应用**

   使用 **TodoWrite 工具** 跟踪产出物的进度。

   按依赖顺序遍历产出物（先处理没有未满足依赖的产出物）：

   a. **对每个状态为 `ready`（依赖已满足）的产出物**：
      - 获取指令：
        ```bash
        openspec instructions <产出物ID> --change "<名称>" --json
        ```
      - 指令 JSON 包括：
        - `context`：项目背景（对你的约束——不要包含在输出中）
        - `rules`：产出物特定规则（对你的约束——不要包含在输出中）
        - `template`：用于输出文件的结构
        - `instruction`：此产出物类型的 schema 特定指导
        - `outputPath`：产出物的写入位置
        - `dependencies`：需要阅读以获取上下文的已完成产出物
      - 阅读已完成的依赖文件以获取上下文
      - 使用 `template` 作为结构创建产出物文件
      - 将 `context` 和 `rules` 作为约束应用——但不要将它们复制到文件中
      - 简要显示进度："已创建 <产出物ID>"

   b. **继续直到所有 `applyRequires` 产出物完成**
      - 创建每个产出物后，重新运行 `openspec status --change "<名称>" --json`
      - 检查 `applyRequires` 中的每个产出物 ID 在 artifacts 数组中是否为 `status: "done"`
      - 当所有 `applyRequires` 产出物完成时停止

   c. **如果某个产出物需要用户输入**（上下文不明确）：
      - 使用 **AskUserQuestion 工具** 澄清
      - 然后继续创建

5. **显示最终状态**
   ```bash
   openspec status --change "<名称>"
   ```

**输出**

完成所有产出物后，总结：
- 变更名称和位置
- 已创建的产出物列表及简要描述
- 就绪状态："所有产出物已创建！准备好实现了。"
- 提示："运行 `/opsx:apply` 或让我开始实现任务。"

**产出物创建指南**

- 遵循 `openspec instructions` 中每种产出物类型的 `instruction` 字段
- schema 定义了每个产出物应包含的内容——遵循它
- 创建新产出物前，先阅读依赖产出物以获取上下文
- 使用 `template` 作为输出文件的结构——填充其章节
- **重要**：`context` 和 `rules` 是对你的约束，不是文件内容
  - 不要将 `<context>`、`<rules>`、`<project_context>` 块复制到产出物中
  - 这些指导你写什么，但不应出现在输出中

**护栏**
- 创建实现所需的所有产出物（由 schema 的 `apply.requires` 定义）
- 创建新产出物前，始终阅读依赖产出物
- 如果上下文严重不明确，询问用户——但优先做出合理决策以保持动力
- 如果同名变更已存在，询问用户是要继续还是创建新的
- 写入后确认每个产出物文件存在，再继续下一个
