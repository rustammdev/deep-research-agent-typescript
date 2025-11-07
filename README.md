# Deep Research Agent

A powerful AI research agent built with TypeScript, LangChain, and DeepAgents that conducts thorough research and generates detailed markdown reports.

## 🌟 Features

- **Intelligent Research**: Automatically searches the web for information using Tavily API
- **Task Management**: Creates and manages to-do lists for research workflows
- **File Operations**: Read, write, and edit files programmatically
- **Real-time Streaming**: See the agent's progress in real-time with streaming updates
- **Markdown Reports**: Generates well-structured research reports with sources
- **OpenAI Integration**: Powered by GPT-4o-mini for intelligent decision-making

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- OpenAI API key
- Tavily API key

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/deep-research-agent-typescript.git
cd deep-research-agent-typescript
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here
```

### Usage

Run the research agent:

```bash
npm start
```

The agent will:

1. Create a to-do list for the research task
2. Search for relevant information
3. Generate a detailed markdown report
4. Save the report to a file

## 🛠️ Available Tools

The agent has access to the following tools:

- **internet_search**: Search the web using Tavily API
- **write_todos**: Create and manage to-do lists
- **write_file**: Create new files
- **edit_file**: Edit existing files
- **read_file**: Read file contents
- **ls**: List files in directories
- **task**: Spawn sub-agents for specific tasks

## 📁 Project Structure

```
deep-research-agent-typescript/
├── tools/
│   ├── search_tool.ts      # Internet search functionality
│   └── agent_tools.ts      # File and task management tools
├── deep_agent.ts           # Main agent configuration
├── package.json            # Project dependencies
├── .env                    # Environment variables (not tracked)
└── README.md              # This file
```

## 🔧 Configuration

You can customize the agent by modifying `deep_agent.ts`:

- **Model**: Change the OpenAI model (default: `gpt-4o-mini`)
- **Temperature**: Adjust creativity (default: `0` for deterministic output)
- **System Prompt**: Customize the agent's behavior and instructions
- **Recursion Limit**: Set maximum steps (default: `50`)

## 📝 Example Output

The agent generates markdown reports with:

- Title and introduction
- Main findings with sources
- Detailed analysis
- Conclusion
- Timestamp

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- [LangChain](https://langchain.com/) - Framework for building LLM applications
- [DeepAgents](https://github.com/langchain-ai/deepagents) - Advanced agent framework
- [Tavily](https://tavily.com/) - AI-powered search API
- [OpenAI](https://openai.com/) - GPT models

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

Made with ❤️ using TypeScript and AI
