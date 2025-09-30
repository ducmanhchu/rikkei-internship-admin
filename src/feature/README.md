# Conventions
## Files
- `mod.ts`: Exports everything
- `components.tsx`: React components for this specific feature
  - `stylesheet.css`: Stylesheet for all components in `component.tsx` (imported from `components.tsx`)
- `hooks.ts`: React hooks
- `redux.ts`: Global state for specific feature
- `rest.ts`: RESTful/Fetching to backend
- `types.ts`: TypeScript types
  - This file is allowed to be exported without namespace

## Notes
- Use `@app/feature` path alias instead of relative path
- Export the feature from `feature/mod.ts` in `mod.ts` with namespace export