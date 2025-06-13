import { describe, it, expect } from 'vitest'
import { render, screen } from '@/lib/test-utils'
import ReportsPage from '../page'

describe('ReportsPage', () => {
  it('renders reports page with correct heading and report list', () => {
    render(<ReportsPage />)
    expect(screen.getByText('Reports')).toBeInTheDocument()
    expect(screen.getByText('View and download your quiz and certificate reports.')).toBeInTheDocument()
    expect(screen.getByText('Quiz Results: Food Safety Basics')).toBeInTheDocument()
    const downloadButtons = screen.getAllByRole('button', { name: /download/i })
    expect(downloadButtons.length).toBeGreaterThan(0)
  })
}) 