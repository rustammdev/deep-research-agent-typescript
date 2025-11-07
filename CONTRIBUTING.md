# Contributing to Deep Research Agent

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/deep-research-agent-typescript.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes: `npm start`
6. Commit your changes: `git commit -m "Add your feature"`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Open a Pull Request

## Code Style

- Use TypeScript for all code
- Follow existing code formatting
- Add JSDoc comments for functions and classes
- Use meaningful variable and function names
- Keep functions small and focused

## Adding New Tools

To add a new tool:

1. Create the tool in `tools/` directory
2. Import and add it to the agent in `deep_agent.ts`
3. Update the system prompt to include the new tool
4. Add documentation in README.md

## Testing

Before submitting a PR:

- Test your changes locally
- Ensure no TypeScript errors
- Verify the agent works as expected
- Update documentation if needed

## Commit Messages

Use clear and descriptive commit messages:

- `feat: Add new feature`
- `fix: Fix bug in tool`
- `docs: Update README`
- `refactor: Improve code structure`
- `test: Add tests`

## Questions?

Feel free to open an issue for any questions or concerns.
