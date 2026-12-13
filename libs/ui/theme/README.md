# mmasif theme (staging copy)

Your current mmasif.com styles, split into SCSS partials so the Angular shell and every remote look
exactly like the site:

| File | Contents |
|---|---|
| `_tokens.scss` | CSS variables: colors for dark (default) and light theme, fonts, spacing |
| `_base.scss` | Reset, body, focus ring, shared type (`.eyebrow`, `.title`, `.lede`, `.pill`) |
| `_header.scss` | Header, nav, theme toggle, mobile menu, scroll progress (for the shell) |
| `_sections.scss` | Experience timeline, skills, principles, contact (for the remotes) |
| `theme.scss` | Imports all of the above |

After the Nx workspace exists, these move to `mmasif/libs/ui/theme/` and each app's `styles.scss`
gets one line: `@use '../../../libs/ui/theme/theme';`

Because the theme is CSS variables on `:root`, switching light/dark in the shell
(`<html data-theme="light">`) restyles every loaded remote too: one theme across independently
deployed micro frontends.
