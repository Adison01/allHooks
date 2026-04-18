# Technical Guide: optimize-hooks Agent

## Architecture

```
┌─────────────────────────────────────────────┐
│   User Request to @optimize-hooks Agent     │
└──────────────┬──────────────────────────────┘
               │
      ┌────────v─────────┐
      │ Agent Activation │
      └────────┬─────────┘
               │
    ┌──────────┴───────────┐
    │  Analysis Pipeline   │
    └──────────┬───────────┘
               │
    ┌──────────v─────────────────────────────────────┐
    │ 1. Discover all .jsx files in src/hooks/       │
    │ 2. Extract imports and dependencies            │
    │ 3. Analyze React patterns (hooks, components)  │
    │ 4. Check for common antipatterns               │
    │ 5. Generate recommendations                    │
    │ 6. Prioritize Issues (Critical → Low)          │
    └──────────┬─────────────────────────────────────┘
               │
    ┌──────────v──────────┐
    │ Generate Report      │
    └──────────┬──────────┘
               │
    ┌──────────v──────────────────────────┐
    │ Present to User for Review/Approval │
    └──────────┬──────────────────────────┘
               │
      ┌────────v────────┐
      │ Apply Changes?  │
      │ (User Decision) │
      └────────┬────────┘
               │
      ┌────────v───────────┐
      │ Apply Optimizations │
      │ Verify Build/Tests  │
      └─────────────────────┘
```

## Agent Definition Location

```
.github/
├── agents/
│   └── optimize-hooks.agent.md    ← Main agent definition
├── AGENTS.md                      ← Agent registry
└── OPTIMIZATION-GUIDE.md          ← User guide
```

## How It Works

### Phase 1: Discovery
The agent uses file system tools to:
- Locate all `.jsx` files in `src/hooks/`
- Read file contents
- Extract imports, dependencies, and component structure

### Phase 2: Analysis
For each file, the agent checks:

#### React Hooks Patterns
```javascript
// Looking for:
✗ useEffect without dependency array
✗ useCallback/useMemo without dependency array
✗ Conditional hook calls
✓ Proper hook usage
✓ Cleanup functions in useEffect
```

#### Performance Patterns
```javascript
// Detecting:
✗ Inline object creation in render
✗ Inline function creation
✗ Missing React.memo
✗ Missing useCallback wrapping
✓ Proper memoization
```

#### Code Quality
```javascript
// Finding:
✗ Unused imports
✗ Dead code
✗ Complex logic (> 50 lines)
✓ Clear naming
✓ Documentation
```

### Phase 3: Recommendation Generation
For each issue found:
```
{
  file: "ComponentName.jsx",
  severity: "CRITICAL" | "MEDIUM" | "LOW",
  issue: "Description of the problem",
  current: "Current code pattern",
  recommended: "Improved code pattern",
  impact: "Performance/maintainability improvement",
  lines: [10, 15]  // Line numbers affected
}
```

### Phase 4: Prioritization
Issues are ranked by:
1. **Impact** on performance/reliability
2. **Ease** of implementation
3. **Frequency** (how many files affected)

```
Priority = Impact × Frequency / Effort
```

### Phase 5: Report Generation
Output includes:
- Summary statistics
- File-by-file analysis
- Before/after code comparisons
- Action items list
- Custom hook suggestions

### Phase 6: Change Application
If approved:
- Apply code modifications
- Run linting/formatting
- Verify build succeeds
- Run tests
- Create git commit with changes

## Patterns the Agent Recognizes

### ✅ Good Patterns (No Issues)
```javascript
// Proper useEffect with dependency array
useEffect(() => {
  const subscription = observable.subscribe();
  return () => subscription.unsubscribe();
}, [observable]);

// Memoized callback
const handleClick = useCallback(() => {
  doSomething(value);
}, [value]);

// Component with memo
export default React.memo(MyComponent);
```

### ❌ Anti-Patterns (Issues Found)
```javascript
// Missing dependency array
useEffect(() => {
  console.log(data);  // ← Will run on every render
});

// Inline object (new reference each render)
<Component config={{ color: 'red' }} />

// Missing memo
const ListItem = ({ item }) => (
  <div>{item.name}</div>  // ← Re-renders unnecessarily
);
```

## Custom Hooks Opportunities

The agent identifies patterns that could become custom hooks:

```
Example: Multiple files using similar useEffect pattern
  → Suggest: Extract to useDataFetch() hook
  → Usage: const data = useDataFetch(url);
```

## Integration with Version Control

When applying changes, the agent:
1. Creates a feature branch (if git is available)
2. Commits changes with descriptive messages
3. Provides diff summary
4. Suggests next steps

```bash
git add src/hooks/*.jsx
git commit -m "chore: optimize hooks for performance

- Remove unused imports from UseEffectHooks.jsx
- Add dependency arrays to 3 useEffect calls
- Memoize 2 components with React.memo
- Extract useDataFetch custom hook"
```

## Configuration

### Files Analyzed
- **Include**: `src/hooks/**/*.jsx`
- **Exclude**: `*.test.jsx`, `.d.ts`

### Tool Set
- File system tools (read/write)
- Code analysis tools
- Linting/formatting tools
- Git version control

### Reporting Options
- Console output (formatted)
- Markdown report (exportable)
- GitHub Issues (optional)
- Team Slack notification (optional)

## Error Handling

If the agent encounters issues:
```
✗ File syntax error
  → Reports line number and issue
  → Skips that file, continues with others
  → Suggests manual review

✗ Test suite fails after changes
  → Reverts changes automatically
  → Reports which optimization caused failure
  → Suggests manual implementation

✗ Build fails
  → Stops optimization
  → Preserves original files
  → Lists breaking changes
```

## Performance Metrics

The agent measures:
- **Compilation time** (before/after)
- **Bundle size** (if bundler available)
- **Component render count** (via React DevTools)
- **Memory usage** (benchmarked)

## Extensibility

To add new optimization patterns, modify:
```
.github/agents/optimize-hooks.agent.md
```

Add to "What to Optimize" section:
```markdown
### New Pattern Category
- ✅ Custom pattern to check
- ✅ Logic for detection
- ✅ Suggested fix
```

## Security & Safety

The agent:
- ✅ Never modifies files without user approval
- ✅ Creates backups before applying changes
- ✅ Runs tests before/after changes
- ✅ Preserves git history
- ✅ Follows team coding standards
- ✅ Validates all syntax changes

## Troubleshooting

| Issue | Cause | Solution |
|-------|-------|----------|
| Agent not found | File not in correct path | Check `.github/agents/` exists |
| Agent creates errors | Pattern detection too broad | Refine agent rules |
| False positives | Over-eager optimization | Add exceptions to agent |
| Slow analysis | Too many files | Narrow scope in agent definition |

---

**Status**: Production-ready  
**Last Updated**: April 4, 2026  
**Maintenance**: Review quarterly or after React version updates
