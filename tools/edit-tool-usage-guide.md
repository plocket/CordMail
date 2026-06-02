# PI Edit Tool Usage Guide

This guide documents best practices and usage patterns for the PI `edit` tool to help ensure successful file modifications.

## Overview

The `edit` tool provides precise text replacement capabilities but requires careful formatting to work properly.

## Important Notes

When using the edit tool, pay special attention to:
- Exact text matching (including whitespace and newlines)
- Proper JSON escaping in multi-line strings
- The tool is very strict about formatting and structure

## Troubleshooting Common Issues

### When the edit tool fails:
1. First, verify that your `oldText` exactly matches what's in the file
2. Try using simpler, single-line replacements before complex multi-line edits
3. If edit fails, use the `write` tool as an alternative approach
4. Consider breaking complex edits into smaller, sequential edits

### JSON Formatting Tips:
- When working with multi-line text, use proper escaping
- Be careful with quotes and special characters in your text replacements
- The tool requires exact JSON formatting without extra spaces or malformed structures

## Proper Usage Patterns

### 1. Simple Text Replacements
The tool works best with simple, single-line text replacements:

```json
{
  "path": "src/file.ts",
  "edits": [
    {
      "oldText": "const oldVar = 'value'",
      "newText": "const newVar = 'updated value'"
    }
  ]
}
```

### 2. Multiple Edits in One Call
You can make multiple edits to the same file:

```json
{
  "path": "src/file.ts",
  "edits": [
    {
      "oldText": "const var1 = 'old'",
      "newText": "const var1 = 'new'"
    },
    {
      "oldText": "const var2 = 'old2'",
      "newText": "const var2 = 'new2'"
    }
  ]
}
```

### 3. Object vs JSON String Input
The tool accepts both formats:

**Object Format:**
```javascript
{
  "path": "./test.txt",
  "edits": [
    {
      "oldText": "Hello World",
      "newText": "Hello Universe"
    }
  ]
}
```

**JSON String Format:**
```javascript
'{"path": "./test.txt", "edits": [{"oldText": "Hello World", "newText": "Hello Universe"}]}'
```

## Common Issues and Solutions

### Issue 1: Complex Multi-line Replacements
**Problem**: Nested newlines and special characters in text can cause parsing issues.

**Solution**: Use simple, targeted replacements instead of complex multi-line patterns.

### Issue 2: Invalid JSON Structure
**Problem**: Malformed JSON strings in parameters.

**Solution**: Ensure proper JSON formatting and escaping of special characters.

### Issue 3: Text Not Found in File
**Problem**: The `oldText` doesn't exactly match content in the file.

**Solution**: Verify exact text matches, including whitespace and formatting.

## Best Practices

1. **Keep edits minimal**: Make only the necessary changes to achieve your goal
2. **Use exact text matching**: `oldText` must match exactly in the file
3. **Validate before applying**: Ensure your replacement text is appropriate
4. **Test simple cases first**: Start with basic replacements before complex ones
5. **Use proper escaping**: When using strings, escape special characters correctly

## Testing the Tool

To test that the edit tool is working properly:

1. Run a simple edit on any text file
2. Verify the change was applied correctly
3. Check that the tool provides appropriate error messages for invalid inputs

## Example Working Use Case

```json
{
  "path": "./cordmail/package.json",
  "edits": [
    {
      "oldText": "\"discord.js\": \"^14.0.0\"",
      "newText": "\"discord.js\": \"^14.0.0\",\n    \"nodemailer\": \"^6.9.10\""
    }
  ]
}
```

This approach ensures successful application of the edit tool while avoiding common pitfalls.