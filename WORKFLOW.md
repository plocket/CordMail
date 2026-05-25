# Substep task workflow

This document provides workflow guidance for completeing NEXT_STEPS.md tasks.

### Prepare

1. Read ./NEXT_STEPS.md to see what task is next in the queue
1. Now and at any point, ask for any critical clarifications if needed
1. Document the clarifications in ./NEXT_STEPS.md, commit, and ask if you should continue

### Task stages of completion

1. **Pseudo code**: Write a pseudo-code draft of the functionality, commit, and ask if you should continue
1. Update ./NEXT_STEPS.md to note the stage of your progress
1. **Write tests**: Before writing code, use TDD practices outlined in the "TDD Testing" section to write tests, commit, and ask if you should continue
1. Update ./NEXT_STEPS.md to note the stage of your progress
1. **Code & Test**: Write code to pass one test, then test
    1. Write code using typescript to pass one test, commit, and ask if you should continue
    1. Update ./NEXT_STEPS.md to note the stage of your progress
    1. Run tests
    1. If any tests fail, edit the code, commit, and ask if you should continue
    1. Repeat the testing, editing, commiting, asking cycle until tests are passing
1. Repeat the **Code & Test** cycle for each test
1. When all tests are passing, update ./NEXT_STEPS.md to note that this task is done
1. Ask what you should do next

## TDD testing

Avoid mocks.

Use a TDD model, including tests for logging and validating error handling. Before each code change, write tests, then write code that will pass the tests. After writing the code, troubleshoot until all tests pass.

Use abstractions that lets most code get tested with unit tests.

Before starting code that needs integration with servers, ask for credentials so that we can continue to follow TDD best practices.

Address edge cases.