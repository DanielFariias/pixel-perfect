## Summary

- Describe the change in 1-3 bullets.

## Green UI Checklist

- [ ] I used wrappers from `src/components/ui` (no direct `radix-ui` usage outside `ui/`).
- [ ] I reused or extended existing patterns in `src/components/patterns` before creating one-off UI.
- [ ] I kept token usage aligned with `src/styles/tokens.css` and `src/index.css`.
- [ ] I validated states for changed controls (`default`, `hover`, `focus`, `disabled`, error when applicable).
- [ ] I checked spacing/radius consistency with Green UI standards.

## Accessibility Baseline

- [ ] Interactive elements have visible focus state.
- [ ] Form fields have proper labels.
- [ ] Keyboard navigation works in changed flows.
- [ ] Text and semantic feedback have sufficient contrast.

## Quality Checks

- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] `npm test`

## Screenshots / Recording

- [ ] Added screenshots or short recording for UI changes.

## Notes

- Mention trade-offs, known limitations, or follow-ups.
