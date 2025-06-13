import React from 'react'
import { render as rtlRender } from '@testing-library/react'
import { type RenderOptions } from '@testing-library/react'

function render(ui: React.ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  return rtlRender(ui, { ...options })
}

// re-export everything
export * from '@testing-library/react'

// override render method
export { render } 