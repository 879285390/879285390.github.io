---
name: openspec-propose
description: 提出新变更——一步完成创建变更并生成所有产出物。当用户想要快速描述他们要构建的内容并获得包含设计、规格和任务的完整提案时使用。
license: MIT
compatibility: 需要 openspec CLI。
metadata:
  author: openspec
  version: "1.0"
  generatedBy: "1.2.0"
---

# 提出新变更

一步完成创建变更并生成所有产出物。

我将创建一个包含以下产出物的变更：
- proposal.md（做什么 & 为什么）
- design.md（怎么做）
- tasks.md（实现步骤）

准备好实现时，运行 /opsx:apply

---

**输入**：用户的请求应包含一个变更名称（kebab-case 格式）或对想要构建的内容的描述。

## 步骤

### 1. 如果没有明确的输入，询问他们想构建什么

使用 **AskUserQuestion 工具**（开放式，无预设选项）询问：
> "你想做什么变更？描述你想构建或修复的内容。"

从他们的描述中推导出 kebab-case 名称（例如 "添加用户认证" → `add-user-auth`）。

**重要**：在理解用户想构建什么之前，不要继续。

### 2. 创建变更目录

```bash
openspec new change "<名称>"
```

这会在 `openspec/changes/<名称>/` 创建脚手架变更，包含 `.openspec.yaml`。

### 3. 获取产出物构建顺序

```bash
openspec status --change "<名称>" --json
```

解析 JSON 以获取：
- `applyRequires`：实现前所需的产出物 ID 数组（例如 `["tasks"]`）
- `artifacts`：所有产出物列表及其状态和依赖关系

### 4. 按顺序创建产出物，直到可以应用

使用 **TodoWrite 工具** 跟踪产出物的进度。

按依赖顺序遍历产出物（先处理没有未满足依赖的产出物）：

**a. 对每个状态为 `ready`（依赖已满足）的产出物：**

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

**b. 继续直到所有 `applyRequires` 产出物完成：**

- 创建每个产出物后，重新运行 `openspec status --change "<名称>" --json`
- 检查 `applyRequires` 中的每个产出物 ID 在 artifacts 数组中是否为 `status: "done"`
- 当所有 `applyRequires` 产出物完成时停止

**c. 如果某个产出物需要用户输入（上下文不明确）：**

- 使用 **AskUserQuestion 工具** 澄清
- 然后继续创建

### 5. 显示最终状态

```bash
openspec status --change "<名称>"
```

## 输出

完成所有产出物后，总结：
- 变更名称和位置
- 已创建的产出物列表及简要描述
- 就绪状态："所有产出物已创建！准备好实现了。"
- 提示："运行 `/opsx:apply` 或让我开始实现任务。"

## 产出物创建指南

- 遵循 `openspec instructions` 中每种产出物类型的 `instruction` 字段
- schema 定义了每个产出物应包含的内容——遵循它
- 创建新产出物前，先阅读依赖产出物以获取上下文
- 使用 `template` 作为输出文件的结构——填充其章节
- **重要**：`context` 和 `rules` 是对你的约束，不是文件内容
  - 不要将 `<context>`、`<rules>`、`<project_context>` 块复制到产出物中
  - 这些指导你写什么，但不应出现在输出中

## 护栏

- 创建实现所需的所有产出物（由 schema 的 `apply.requires` 定义）
- 创建新产出物前，始终阅读依赖产出物
- 如果上下文严重不明确，询问用户——但优先做出合理决策以保持动力
- 如果同名变更已存在，询问用户是要继续还是创建新的
- 写入后确认每个产出物文件存在，再继续下一个
