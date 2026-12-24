---
name: openspec-archive-change
description: Archive a completed change in the experimental workflow. Use when the user wants to finalize and archive a change after implementation is complete.
license: MIT
compatibility: Requires openspec CLI.
metadata:
  author: openspec
  version: "1.0"
  generatedBy: "1.2.0"
---

Archive a completed change in the experimental workflow.

**Input**: Optionally specify a change name. If omitted, check if it can be inferred from conversation context. If vague or ambiguous you MUST prompt for available changes.

**Steps**

1. **If no change name provided, prompt for selection**

   Run `openspec list --json` to get available changes. Use the **AskUserQuestion tool** to let the user select.

   Show only active changes (not already archived).
   Include the schema used for each change if available.

   **IMPORTANT**: Do NOT guess or auto-select a change. Always let the user choose.

2. **Check artifact completion status**

   Run `openspec status --change "<name>" --json` to check artifact completion.

   Parse the JSON to understand:
   - `schemaName`: The workflow being used
   - `artifacts`: List of artifacts with their status (`done` or other)

   **If any artifacts are not `done`:**
   - Display warning listing incomplete artifacts
   - Use **AskUserQuestion tool** to confirm user wants to proceed
   - Proceed if user confirms

3. **Check task completion status**

   Read the tasks file (typically `tasks.md`) to check for incomplete tasks.

   Count tasks marked with `- [ ]` (incomplete) vs `- [x]` (complete).

   **If incomplete tasks found:**
   - Display warning showing count of incomplete tasks
   - Use **AskUserQuestion tool** to confirm user wants to proceed
   - Proceed if user confirms

   **If no tasks file exists:** Proceed without task-related warning.

4. **Assess delta spec sync state**

   Check for delta specs at `openspec/changes/<name>/specs/`. If none exist, proceed without sync prompt.

   **If delta specs exist:**
   - Compare each delta spec with its corresponding main spec at `openspec/specs/<capability>/spec.md`
   - Determine what changes would be applied (adds, modifications, removals, renames)
   - Show a combined summary before prompting

   **Prompt options:**
   - If changes needed: "Sync now (recommended)", "Archive without syncing"
   - If already synced: "Archive now", "Sync anyway", "Cancel"

   If user chooses sync, use Task tool (subagent_type: "general-purpose", prompt: "Use Skill tool to invoke openspec-sync-specs for change '<name>'. Delta spec analysis: <include the analyzed delta spec summary>"). Proceed to archive regardless of choice.

5. **Perform the archive**

   Create the archive directory if it doesn't exist:
   ```bash
   mkdir -p openspec/changes/archive
   ```

   Generate target name using current date: `YYYY-MM-DD-<change-name>`

   **Check if target already exists:**
   - If yes: Fail with error, suggest renaming existing archive or using different date
   - If no: Move the change directory to archive

   ```bash
   mv openspec/changes/<name> openspec/changes/archive/YYYY-MM-DD-<name>
   ```

6. **Display summary**

   Show archive completion summary including:
   - Change name
   - Schema that was used
   - Archive location
   - Whether specs were synced (if applicable)
   - Note about any warnings (incomplete artifacts/tasks)

**Output On Success**

```
## Archive Complete

**Change:** <change-name>
**Schema:** <schema-name>
**Archived to:** openspec/changes/archive/YYYY-MM-DD-<name>/
**Specs:** ✓ Synced to main specs (or "No delta specs" or "Sync skipped")

All artifacts complete. All tasks complete.
```

**Guardrails**
- Always prompt for change selection if not provided
- Use artifact graph (openspec status --json) for completion checking
- Don't block archive on warnings - just inform and confirm
- Preserve .openspec.yaml when moving to archive (it moves with the directory)
- Show clear summary of what happened
- If sync is requested, use openspec-sync-specs approach (agent-driven)
- If delta specs exist, always run the sync assessment and show the combined summary before prompting

---

# 中文翻译

归档实验性工作流中已完成的变更。

**输入**：可选地指定变更名称。如果省略，检查是否可从对话上下文推断。如果含糊或不明确，你**必须**提示可用的变更。

**步骤**

1. **如果未提供变更名称，提示选择**

   运行 `openspec list --json` 获取可用变更。使用 **AskUserQuestion 工具** 让用户选择。

   仅显示活跃的变更（尚未归档的）。
   如果可用，包含每个变更使用的 schema。

   **重要**：不要猜测或自动选择变更。始终让用户选择。

2. **检查产出物完成状态**

   运行 `openspec status --change "<名称>" --json` 检查产出物完成情况。

   解析 JSON 以了解：
   - `schemaName`：使用的工作流
   - `artifacts`：产出物列表及其状态（`done` 或其他）

   **如果有产出物未完成：**
   - 显示警告，列出未完成的产出物
   - 使用 **AskUserQuestion 工具** 确认用户是否要继续
   - 用户确认后继续

3. **检查任务完成状态**

   阅读任务文件（通常为 `tasks.md`）检查未完成的任务。

   统计标记为 `- [ ]`（未完成）与 `- [x]`（已完成）的任务。

   **如果发现未完成的任务：**
   - 显示警告，展示未完成任务数量
   - 使用 **AskUserQuestion 工具** 确认用户是否要继续
   - 用户确认后继续

   **如果没有任务文件：** 无需任务相关警告，直接继续。

4. **评估增量规格同步状态**

   检查 `openspec/changes/<名称>/specs/` 下的增量规格。如果不存在，直接继续，无需同步提示。

   **如果增量规格存在：**
   - 将每个增量规格与其对应的主规格 `openspec/specs/<能力>/spec.md` 进行对比
   - 确定哪些更改将被应用（新增、修改、删除、重命名）
   - 在提示前展示合并摘要

   **提示选项：**
   - 如果需要更改："立即同步（推荐）"、"跳过同步直接归档"
   - 如果已同步："立即归档"、"仍然同步"、"取消"

   如果用户选择同步，使用 Task 工具（subagent_type: "general-purpose", prompt: "使用 Skill 工具调用 openspec-sync-specs，变更为 '<名称>'。增量规格分析：<包含已分析的增量规格摘要>"）。无论选择如何，继续归档。

5. **执行归档**

   如果归档目录不存在，创建它：
   ```bash
   mkdir -p openspec/changes/archive
   ```

   使用当前日期生成目标名称：`YYYY-MM-DD-<变更名称>`

   **检查目标是否已存在：**
   - 如果是：报错，建议重命名现有归档或使用不同日期
   - 如果否：将变更目录移至归档

   ```bash
   mv openspec/changes/<名称> openspec/changes/archive/YYYY-MM-DD-<名称>
   ```

6. **显示摘要**

   展示归档完成摘要，包括：
   - 变更名称
   - 使用的 schema
   - 归档位置
   - 规格是否已同步（如适用）
   - 关于任何警告的说明（未完成的产出物/任务）

**成功时的输出**

```
## 归档完成

**变更：** <变更名称>
**Schema：** <schema名称>
**归档至：** openspec/changes/archive/YYYY-MM-DD-<名称>/
**规格：** ✓ 已同步至主规格（或"无增量规格"或"跳过同步"）

所有产出物已完成。所有任务已完成。
```

**护栏**
- 如果未提供，始终提示选择变更
- 使用产出物图（openspec status --json）检查完成状态
- 不要因警告而阻止归档——只需告知并确认
- 移至归档时保留 .openspec.yaml（随目录一起移动）
- 展示清晰的操作摘要
- 如果请求同步，使用 openspec-sync-specs 方式（代理驱动）
- 如果增量规格存在，始终运行同步评估并在提示前展示合并摘要
