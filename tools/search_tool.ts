/**
 * Internet Search Tool
 * 
 * Provides web search capabilities using the Tavily API.
 * Supports different search topics and configurable result limits.
 */

import { tool } from "langchain";
import { TavilySearch } from "@langchain/tavily";
import { z } from "zod";
import type { LangGraphRunnableConfig } from "@langchain/langgraph";

/**
 * Internet search tool powered by Tavily API
 * 
 * @param query - The search query string
 * @param maxResults - Maximum number of results to return (default: 5)
 * @param topic - Search topic category: general, news, or finance (default: general)
 * @param includeRawContent - Whether to include raw HTML content (default: false)
 * @param config - LangGraph configuration for streaming updates
 * @returns Search results from Tavily API
 */
export const internetSearch = tool(
  async ({
    query,
    maxResults = 5,
    topic = "general",
    includeRawContent = false,
  }: {
    query: string;
    maxResults?: number;
    topic?: "general" | "news" | "finance";
    includeRawContent?: boolean;
  }, config: LangGraphRunnableConfig) => {
    // Stream search status to user
    config.writer?.(`🔍 Searching for: "${query}"...`);
    
    // Initialize Tavily search with configuration
    const tavilySearch = new TavilySearch({
      maxResults,
      tavilyApiKey: process.env.TAVILY_API_KEY,
      includeRawContent,
      topic,
    });
    
    // Execute search and return results
    const result = await tavilySearch._call({ query });
    config.writer?.(`✅ Search completed, found results`);
    
    return result;
  },
  {
    name: "internet_search",
    description: "Run a web search",
    schema: z.object({
      query: z.string().describe("The search query"),
      maxResults: z
        .number()
        .optional()
        .default(5)
        .describe("Maximum number of results to return"),
      topic: z
        .enum(["general", "news", "finance"])
        .optional()
        .default("general")
        .describe("Search topic category"),
      includeRawContent: z
        .boolean()
        .optional()
        .default(false)
        .describe("Whether to include raw content"),
    }),
  },
);