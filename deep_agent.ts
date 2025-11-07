/**
 * Deep Research Agent
 * 
 * An intelligent AI agent that conducts research and generates detailed reports.
 * Built with LangChain, DeepAgents, and OpenAI GPT-4o-mini.
 * 
 * @author Your Name
 * @version 1.0.0
 */

import { createDeepAgent } from "deepagents";
import { internetSearch } from "./tools/search_tool";
import {
  writeTodos,
  listFiles,
  readFile,
  writeFile,
  editFile,
  taskTool,
} from "./tools/agent_tools";
import { ChatOpenAI } from "@langchain/openai";
import "dotenv/config"; // Load environment variables from .env file

/**
 * System prompt that defines the agent's behavior and workflow.
 * This prompt guides the agent through the research process step by step.
 */
const researchInstructions = `You are an expert researcher. Your job is to conduct thorough research and write a detailed report.

WORKFLOW (follow these steps in order):
1. Create a to-do list using write_todos tool
2. Search for information using internet_search tool (do this ONCE)
3. Create a markdown file using write_file tool with your findings
4. STOP after creating the file - your job is done

IMPORTANT RULES:
- Use RELATIVE file paths only (e.g., "report.md" NOT "/report.md")
- After successfully creating the file, STOP - do not try to create it again
- If file creation fails, try ONE more time with a simpler filename
- Do not use absolute paths like /home/user/file.md

Your report should include:
- Title
- Introduction
- Main findings (with sources)
- Conclusion
- Timestamp

Available tools:
- internet_search: Search the web
- write_todos: Create to-do list
- write_file: Create files (use relative paths!)
`;

/**
 * Create the deep research agent with all available tools.
 * The agent uses GPT-4o-mini for intelligent decision-making.
 */
const agent = createDeepAgent({
  tools: [
    internetSearch,    // Web search capability
    writeTodos,        // Task management
    listFiles,         // File system navigation
    readFile,          // File reading
    writeFile,         // File creation
    editFile,          // File editing
    taskTool,          // Sub-agent spawning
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