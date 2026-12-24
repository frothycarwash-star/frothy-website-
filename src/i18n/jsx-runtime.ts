// JSX runtime used for all of src/ (see jsxImportSource in tsconfig.app.json).
// Identical to React's, except text is translated on the way through.
import { Fragment, jsx as reactJsx, jsxs as reactJsxs } from 'react/jsx-runtime'
import { localizeProps } from './jsx'

export type { JSX } from 'react/jsx-runtime'
export { Fragment }

export const jsx: typeof reactJsx = (type, props, key) =>
  reactJsx(type, localizeProps(type, props as Record<string, unknown>), key)

export const jsxs: typeof reactJsxs = (type, props, key) =>
  reactJsxs(type, localizeProps(type, props as Record<string, unknown>), key)
