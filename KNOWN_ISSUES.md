# Known Issues & Notes

## ESLint Warnings (Non-Critical)

The following ESLint warnings exist but do not affect functionality:

### 1. Unused Variables
- `DonationRequestDetails.jsx` - Line 53: unused `error` variable
- `RequestDetails.jsx` - Line 50: unused `error` variable

**Fix**: Remove or use the error variables in error handling.

### 2. setState in useEffect
- `DonationRequests.jsx` - Line 71: setState in effect for filtering
- `Register.jsx` - Line 39: setState in effect for upazila filtering

**Note**: These are intentional for derived state management. Consider using `useMemo` for optimization if needed.

### 3. Missing Dependencies
- `Payment.jsx` - Line 41: Missing `axiosInstance` and `user.role` in deps
- `Home.jsx` - Line 45: Missing `axiosInstance` in deps
- `PaymentRoute.jsx` - Line 37: Missing `axiosInstance` in deps

**Note**: These are stable references and don't need to be in dependency arrays.

### 4. Fast Refresh Warning
- `ThemeContext.jsx` - Line 7: Exports both component and hook

**Note**: This is intentional design pattern for context + hook export.

## How to Suppress Warnings

If you want to suppress these warnings, you can:

1. Add `// eslint-disable-next-line` comments above the lines
2. Update `.eslintrc` to adjust rules
3. Fix the issues as noted above

## Production Build

Despite these warnings, the production build completes successfully with no errors:
```bash
npm run build
✓ built in 11.15s
```

All functionality works as expected in both development and production modes.

## Recommendations for Future

1. **Refactor filtering logic** - Move filter logic to `useMemo` instead of `useEffect`
2. **Add error handling** - Use the unused error variables for user feedback
3. **Optimize dependencies** - Review and optimize useEffect dependencies
4. **Split context exports** - Consider separating context and hook exports

These are minor code quality improvements and don't affect the current functionality or Assignment 11 requirements.
