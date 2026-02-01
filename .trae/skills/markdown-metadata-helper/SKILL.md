---
name: "markdown-metadata-helper"
description: "Adds or updates front-matter metadata (title, description, date, order) in Markdown files. Invoke when the user asks to add metadata or front-matter to MD files."
---

# Markdown Metadata Helper

This skill helps you automatically add or update front-matter metadata in Markdown files.

## When to Use

Invoke this skill when:
- The user wants to add `title`, `description`, `date`, or `order` to a markdown file.
- The user asks to "fix metadata" or "add front-matter".
- A new markdown file is created and needs standard metadata.

## Usage Instructions

1.  **Analyze the Content**: Read the markdown file to infer the `title` and `description` if not provided.
2.  **Determine Metadata**:
    *   `title`: Use the first H1 heading (`# Title`) or the filename if no heading exists.
    *   `description`: Summarize the first paragraph or use the first few sentences.
    *   `date`: Use the current date in `YYYY-MM-DD` format if not specified.
    *   `order`: Ask the user or infer from the filename (e.g., `01-intro.md` -> order: 1).
3.  **Construct Front-matter**:
    ```yaml
    ---
    title: "Inferred Title"
    description: "Inferred description."
    date: 2024-01-01
    order: 1
    ---
    ```
4.  **Apply Changes**: Use `SearchReplace` or `Write` to prepend the front-matter to the file.

## Example

**User Request**: "Add metadata to `docs/guide.md`"

**Action**:
1. Read `docs/guide.md`.
2. Found `# User Guide` and content starting with "This guide explains...".
3. Prepend:
   ```markdown
   ---
   title: "User Guide"
   description: "This guide explains how to use the system."
   date: 2024-02-01
   order: 10
   ---
   ```
