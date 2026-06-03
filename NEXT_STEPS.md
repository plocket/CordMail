# Next Steps - Phase 2, Step 2: Core infrastructure, email handler

This document provides detailed substeps for implementing the Discord bot foundation at Phase 2, step 2, task 1.

Set up the event handling system using this queue of tasks using the stages described in ./WORKFLOW.md.

## Phase 2, Step 2 tasks/improvements
Update the stage of development of each task as you make progress.

1. ✅ Change validateEmail to return an object - whether the email was valid and, if something wasn't valid, the reasons it wasn't valid. It should collect all the things that are wrong with the address.
2. ✅ Change the emailHandler unit tests to test the changed return value
3. ✅ Run the tests to troubleshoot problems until the tests are passing.
4. ✅ Improved error messages to be more descriptive - changed "Invalid email format" to "Email must follow the format: user@domain.extension (e.g., user@example.com)"
5. Follow instructions in ./tools/edit-tool-usage-guide.md to make the following file changes:
6. Report back about results and ask questions about the next task