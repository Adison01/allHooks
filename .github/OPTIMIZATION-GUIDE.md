# 🚀 Hooks Optimization Agent - Quick Reference

## What is This?

A custom VS Code Copilot agent that automatically analyzes and optimizes all `.jsx` files in your `src/hooks/` folder.

## How to Use

### Option 1: Using Slash Command
```
Type in VS Code Copilot Chat:
/optimize-hooks
```

### Option 2: Mention the Agent
```
@optimize-hooks analyze all jsx files in the hooks folder
```

### Option 3: Specific Request
```
@optimize-hooks generate a performance optimization report for our hooks
```

## What It Analyzes

✅ **Performance Issues**
- Missing `React.memo()` on components
- Missing dependency arrays in `useEffect`, `useCallback`, `useMemo`
- Unnecessary re-renders
- Inline objects/arrays that should be memoized

✅ **Code Quality**
- Unused imports and variables
- Inconsistent naming conventions
- Missing documentation
- Complex logic worth extracting

✅ **React Best Practices**
- Correct hook usage and ordering
- Proper cleanup functions
- `useLayoutEffect` vs `useEffect` selection
- Custom hook extraction opportunities

## Expected Output

The agent will provide:

1. **File-by-File Analysis**
   - Current hooks used
   - Issues found
   - Severity level

2. **Detailed Recommendations**
   - Before/after code examples
   - Explanation of changes
   - Performance impact

3. **Priority Action Items**
   - Critical issues first
   - High-impact improvements
   - Nice-to-have optimizations

4. **Custom Hook Opportunities**
   - Patterns to extract
   - New hooks to create
   - Usage examples

## Example Report Section

```
## ❌ UseEffectHooks.jsx

Issues Found: 3
- 🔴 CRITICAL: Missing dependency array in useEffect
- 🟡 MEDIUM: Unused import statement
- 🟢 LOW: Could be optimized with useCallback

Recommendation:
Add dependency array to avoid infinite loops...
[code example]

Impact: Prevents performance issues and bugs
```

## Project Structure

```
.github/
├── AGENTS.md                          ← Agent registry
└── agents/
    └── optimize-hooks.agent.md        ← Agent definition
```

## Files That Will Be Analyzed

The agent scans: `src/hooks/*.jsx`
```
✓ ContextExample.jsx
✓ HeaderForUseCallBackHook.jsx
✓ StateExample.jsx
✓ UseCallBackHook.jsx
✓ UseDeferredValueHook.jsx
✓ UseEffectHooks.jsx
✓ UseIdExample.jsx
✓ UseImperativeHandleHookExample.jsx
✓ UseIntionEffectHook.jsx
✓ UseLayoutEffect.jsx
✓ UseMemoHookExample.jsx
✓ UseReducerExample.jsx
✓ UseRefHookExample.jsx
✓ UseSyncExternalStoreHook.jsx
✓ UseTransitionHookExample.jsx
```

## Tips for Best Results

1. **Run on clean git state**
   ```bash
   git add .
   git commit -m "checkpoint before optimization"
   ```

2. **Review suggestions first**
   Don't automatically apply all recommendations

3. **Test after changes**
   ```bash
   npm run dev
   npm test
   ```

4. **Share findings with team**
   Use the report for code review discussions

## Common Questions

**Q: Will it modify my files automatically?**  
A: No, it will show you recommendations first. You approve before changes are applied.

**Q: Can it extract custom hooks?**  
A: Yes, it identifies patterns and suggests new custom hooks.

**Q: How long does analysis take?**  
A: Typically 1-2 minutes for all files.

**Q: What if I disagree with a recommendation?**  
A: You can skip specific suggestions or ask for clarification.

## Next Steps

1. Open VS Code with this project
2. Open Copilot Chat (Ctrl+Shift+I on Windows, Cmd+Shift+I on Mac)
3. Type: `@optimize-hooks` or `/optimize-hooks`
4. Review the optimization report
5. Apply recommended changes

---

**Created**: The custom agent is registered in `.github/agents/optimize-hooks.agent.md`  
**Status**: Ready to use  
**Scope**: All .jsx files in `src/hooks/`

For team members: Just invoke the agent through Copilot Chat whenever you want to optimize the hooks!
