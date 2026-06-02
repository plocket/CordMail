# Substep task workflow

This document provides workflow guidance for completeing NEXT_STEPS.md tasks.

**Before anything else** read ./tools/edit-tool-usage-guide.md. Many LLMs struggle with the `edit` tool. We believe you can do this!

1. Read ./NEXT_STEPS.md to see what task/improvement is next in the queue
2. Now and at any point, ask for any critical clarifications if needed
3. Document the clarifications in ./NEXT_STEPS.md, commit, and ask if you should continue
4. Follow the instructions in the "TDD testing" section for one task/improvement
5. Update ./NEXT_STEPS.md to note the stage of your progress
6. Ask what you should do next

## TDD testing

Avoid mocks. Use integration tests instead. Include tests for logging and validating error handling. Address edge cases.

# Help with tools

When you have trouble with the `edit` tool, read ./tools/edit-tool-usage-guide.md.
