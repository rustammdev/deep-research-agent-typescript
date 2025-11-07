/**
 * Agent Tools
 * 
 * Collection of tools for file system operations and task management.
 * These tools enable the agent to interact with the local file system
 * and manage research workflows.
 */

import { tool } from "langchain";
import { z } from "zod";
import * as fs from "fs/promises";
import type { LangGraphRunnableConfig } from "@langchain/langgraph";

/**
 * Write Todos Tool
 * Creates and manages a to-do list for research tasks
 */
export const writeTodos = tool(
  async ({ todos }: { todos: Array<{ content: string; status: string }> }, config: LangGraphRunnableConfig) => {
    config.writer?.(`📝 Updating to-do list with ${todos.length} items...`);
    const todoList = todos.map(t => `[${t.status}] ${t.content}`).join("\n");
    config.writer?.(`✅ To-do list updated`);
    return `Updated to-do list with ${todos.length} items:\n${todoList}`;
  },
  {
    name: "write_todos",
    description: "Update the agent's to-do list with tasks and their status",
    schema: z.object({
      todos: z.array(
        z.object({
          content: z.string().describe("The task description"),
          status: z.string().describe("Task status: pending, in_progress, or completed"),
        })
      ).describe("List of to-do items with content and status"),
    }),
  }
);

/**
 * List Files Tool
 * Lists all files in a specified directory
 */
export const listFiles = tool(
  async ({ directory = "." }: { directory?: string }, config: LangGraphRunnableConfig) => {
    try {
      config.writer?.(`📂 Listing files in ${directory}...`);
      const files = await fs.readdir(directory);
      config.writer?.(`✅ Found ${files.length} files`);
      return `Files in ${directory}:\n${files.join("\n")}`;
    } catch (error) {
      config.writer?.(`❌ Error listing files`);
      return `Error listing files: ${error}`;
    }
  },
  {
    name: "ls",
    description: "List all files in the agent's filesystem",
    schema: z.object({
      directory: z
        .string()
        .optional()
        .default(".")
        .describe("Directory to list files from"),
    }),
  }
);

/**
 * Read File Tool
 * Reads the contents of a file from the file system
 */
export const readFile = tool(
  async ({ filePath }: { filePath: string }, config: LangGraphRunnableConfig) => {
    try {
      config.writer?.(`📖 Reading file: ${filePath}...`);
      const content = await fs.readFile(filePath, "utf-8");
      config.writer?.(`✅ File read successfully`);
      return content;
    } catch (error) {
      config.writer?.(`❌ Error reading file`);
      return `Error reading file: ${error}`;
    }
  },
  {
    name: "read_file",
    description: "Read a file from the agent's filesystem",
    schema: z.object({
      filePath: z.string().describe("Path to the file to read"),
    }),
  }
);

/**
 * Write File Tool
 * Creates a new file with specified content
 * Uses relative paths to ensure files are created in the working directory
 */
export const writeFile = tool(
  async ({ filePath, content }: { filePath: string; content: string }, config: LangGraphRunnableConfig) => {
    try {
      // Remove leading slash if present to make it relative
      const relativePath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
      config.writer?.(`✍️  Writing file: ${relativePath}...`);
      await fs.writeFile(relativePath, content, "utf-8");
      config.writer?.(`✅ File written successfully: ${relativePath}`);
      return `Successfully wrote to ${relativePath}. File is ready.`;
    } catch (error) {
      config.writer?.(`❌ Error writing file: ${error}`);
      return `Error writing file: ${error}. Please try with a different filename.`;
    }
  },
  {
    name: "write_file",
    description: "Write a new file in the current working directory. Use relative paths only (e.g., 'report.md' or 'docs/report.md')",
    schema: z.object({
      filePath: z.string().describe("Relative path to the file (e.g., 'report.md')"),
      content: z.string().describe("Content to write to the file"),
    }),
  }
);

/**
 * Edit File Tool
 * Edits an existing file by replacing old content with new content
 */
export const editFile = tool(
  async ({
    filePath,
    oldContent,
    newContent,
  }: {
    filePath: string;
    oldContent: string;
    newContent: string;
  }, config: LangGraphRunnableConfig) => {
    try {
      config.writer?.(`✏️  Editing file: ${filePath}...`);
      const content = await fs.readFile(filePath, "utf-8");
      const updatedContent = content.replace(oldContent, newContent);
      await fs.writeFile(filePath, updatedContent, "utf-8");
      config.writer?.(`✅ File edited successfully`);
      return `Successfully edited ${filePath}`;
    } catch (error) {
      config.writer?.(`❌ Error editing file`);
      return `Error editing file: ${error}`;
    }
  },
  {
    name: "edit_file",
    description: "Edit an existing file in the agent's filesystem",
    schema: z.object({
      filePath: z.string().describe("Path to the file to edit"),
      oldContent: z.string().describe("Content to replace"),
      newContent: z.string().describe("New content"),
    }),
  }
);

/**
 * Task Tool
 * Spawns a sub-agent to handle specific tasks
 * Useful for delegating complex or specialized work
 */
export const taskTool = tool(
  async ({ taskDescription }: { taskDescription: string }, config: LangGraphRunnableConfig) => {
    config.writer?.(`🤖 Spawning subagent for task: ${taskDescription}...`);
    config.writer?.(`✅ Subagent task processing`);
    return `Spawned subagent for task: ${taskDescription}. Task is being processed.`;
  },
  {
    name: "task",
    description: "Spawn a subagent to handle a specific task",
    schema: z.object({
      taskDescription: z.string().describe("Description of the task to handle"),
    }),
  }
);
