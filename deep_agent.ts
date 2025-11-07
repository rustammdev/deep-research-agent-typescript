/**
 * Deep Research Agent
 * 
 * An intelligent AI agent that conducts research and generates detailed reports.
 * Built with LangChain, DeepAgents, and OpenAI GPT-4o-mini.
 * 
 * Features:
 * - FilesystemBackend: Built-in file system operations (ls, read_file, write_file, edit_file, glob, grep)
 * - Internet Search: Web search capability via Tavily API
 * - Real-time Streaming: See agent progress in real-time
 * - Markdown Reports: Generates well-structured research reports
 * 
 * @author rustam
 * @version 1.0.0
 */

import { createDeepAgent, FilesystemBackend } from "deepagents";
import { internetSearch } from "./tools/search_tool";
import { ChatOpenAI } from "@langchain/openai";
import "dotenv/config"; // Load environment variables from .env file

/**
 * System prompt that defines the agent's behavior and workflow.
 * This prompt guides the agent through the research process step by step.
 */
const researchInstructions = `You are an expert researcher. Your job is to conduct thorough research and write a detailed report.

WORKFLOW (follow these steps in order):
1. Search for information using internet_search tool (do this ONCE)
2. Create a markdown file using write_file tool with your findings
3. STOP after creating the file - your job is done

IMPORTANT RULES:
- Use RELATIVE file paths only (e.g., "report.md" NOT "/report.md")
- After successfully creating the file, STOP - do not try to create it again
- If file creation fails, try ONE more time with a simpler filename

Your report should include:
- Title
- Introduction
- Main findings (with sources)
- Conclusion
- Timestamp

Available tools:
- internet_search: Search the web for information
`;

/**
 * Create the deep research agent with FilesystemBackend and custom tools.
 * 
 * FilesystemBackend provides built-in file system operations:
 * - ls: List files with metadata (size, modified time)
 * - read_file: Read file contents with line numbers and pagination
 * - write_file: Create new files
 * - edit_file: Perform exact string replacements (supports global replace)
 * - glob: Find files matching patterns 
 * - grep: Search file contents with context (files only, content, or counts)
 * 
 * Configuration:
 * - rootDir: Working directory for file operations (current directory)
 * - virtualMode: Enables safe file operations with validation
 */
const agent = createDeepAgent({
  backend: new FilesystemBackend({
    rootDir: ".",        // Current directory as root
    virtualMode: true,   // Enable safe mode with validation
  }),
  tools: [
    internetSearch,      // Custom web search tool via Tavily API
  ],
  systemPrompt: researchInstructions,
  model: new ChatOpenAI({
    modelName: "gpt-4o-mini",  // Fast and cost-effective model
    temperature: 0,             // Deterministic output for consistency
  }),
});

/**
 * Main execution function
 * Streams the agent's research process in real-time
 */
async function runResearchAgent() {
  console.log("🚀 Starting research agent...\n");

  // Stream the agent's execution with custom mode for detailed output
  const stream = await agent.stream(
    { 
      messages: [{ 
        role: "user", 
        content: "Research about LangGraph and create a detailed report in a markdown file named 'langgraph_report.md'" 
      }] 
    },
    { 
      streamMode: "custom",    // Enable custom streaming for tool outputs
      recursionLimit: 50       // Maximum steps to prevent infinite loops
    }
  );

  // Process and display each chunk of the stream
  for await (const chunk of stream) {
    if (typeof chunk === "string") {
      process.stdout.write(chunk);
    }
  }

  console.log("\n\n✨ Research completed!");
}

// Execute the agent
runResearchAgent().catch((error) => {
  console.error("❌ Error running agent:", error);
  process.exit(1);
});