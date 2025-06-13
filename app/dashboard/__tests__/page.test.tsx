import { describe, it, expect } from 'vitest'
import { render, screen } from '@/lib/test-utils'
import DashboardPage from '../page'

describe('DashboardPage', () => {
  it('renders dashboard page with correct heading', () => {
    render(<DashboardPage />)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })
}) 