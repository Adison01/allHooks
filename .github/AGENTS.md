---
name: "Hooks Project Agents"
---

# Custom Agents for Hooks Project

This file documents the custom agents available in this workspace.

## 🎯 optimize-hooks

**Purpose**: Optimize all .jsx files in the hooks folder for performance and best practices

**What it does**:
- Scans all `.jsx` files in `src/hooks/`
- Analyzes React component patterns
- Identifies performance bottlenecks
- Suggests code optimizations
- Generates a comprehensive optimization report

**When to use**:
- Initial code review of all hooks
- Preparing code for production
- Looking for performance improvements
- Refactoring opportunities
- Finding custom hook extraction candidates

**How to invoke**:
```
/optimize-hooks

or in chat:
@optimize-hooks analyze and optimize all hooks
```

**What you'll get**:
- ✅ Analysis report for each .jsx file
- ✅ Performance optimization opportunities
- ✅ Best practices recommendations
- ✅ Custom hook extraction suggestions
- ✅ Priority ranking of issues
- ✅ Before/after code examples

**Example usage**:
```
User: @optimize-hooks please analyze all jsx files and generate optimization report
Response: [Comprehensive analysis with issues, recommendations, and priorities]
```

---

## Agent Features

### Performance Analysis
Checks for:
- Unnecessary re-renders
- Missing memoization
- Incomplete dependency arrays
- Inefficient state management

### Code Quality
Checks for:
- Unused code
- Naming conventions
- Documentation gaps
- Complex logic candidates for extraction

### React Best Practices
Ensures:
- Correct hook usage
- Proper cleanup functions
- useEffect vs useLayoutEffect decisions
- Custom hook opportunities

---

## Next Steps

1. **Invoke the agent**: `/optimize-hooks` or mention `@optimize-hooks`
2. **Review recommendations**: Check the generated report
3. **Apply changes**: Agent can auto-apply changes or suggest them
4. **Track improvements**: Monitor performance metrics

---

For more information, see:
- [optimize-hooks Agent](./.github/agents/optimize-hooks.agent.md)
- [React Hooks Documentation](https://react.dev/reference/react)
