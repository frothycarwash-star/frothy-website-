// Development counterpart of jsx-runtime.ts.
import { Fragment, jsxDEV as reactJsxDEV } from 'react/jsx-dev-runtime'
import { localizeProps } from './jsx'

export type { JSX } from 'react/jsx-dev-runtime'
export { Fragment }

export const jsxDEV: typeof reactJsxDEV = (type, props, ...rest) =>
  reactJsxDEV(type, localizeProps(type, props as Record<string, unknown>), ...rest)
