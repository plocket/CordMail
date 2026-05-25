# Test Driven Development (TDD) Flow

```mermaid
flowchart TD
    A[Write Failing Test] --> B[Run Test (Fails)]
    B --> C[Write Minimal Code to Pass Test]
    C --> D[Run Test (Passes)]
    D --> E[Refactor Code]
    E --> F[Run Tests (All Pass)]
    F --> G{Are All Tests Passing?}
    G -->|No| A
    G -->|Yes| H[Continue with Next Feature]
    
    style A fill:#f9f,stroke:#333
    style B fill:#fff,stroke:#333
    style C fill:#ff9,stroke:#333
    style D fill:#fff,stroke:#333
    style E fill:#9f9,stroke:#333
    style F fill:#fff,stroke:#333
    style G fill:#ff9,stroke:#333
    style H fill:#9ff,stroke:#333
```

## TDD Cycle Steps

1. **Write a failing test** - Write a small test that defines the desired behavior
2. **Run the test (fails)** - Verify the test fails because the functionality doesn't exist yet
3. **Write minimal code to pass the test** - Implement just enough code to make the test pass
4. **Run the test (passes)** - Verify the test now passes
5. **Refactor code** - Improve the implementation while ensuring all tests still pass
6. **Run tests (all pass)** - Ensure all tests continue to pass after refactoring
7. **Repeat** - Go back to step 1 for the next feature or improvement

## The Red-Green-Refactor Cycle

The TDD process follows the Red-Green-Refactor cycle:

```
RED: Write test → Test fails
GREEN: Implement code → Test passes  
REFactor: Improve code structure → Tests still pass
```

This cycle ensures:
- Code is written only when needed
- Requirements are clearly defined through tests
- Implementation stays focused and minimal
- Code quality is maintained through refactoring