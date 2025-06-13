import { describe, it, expect } from 'vitest'
import { render, screen } from '@/lib/test-utils'
import AnalyticsPage from '../page'

describe('AnalyticsPage', () => {
  it('renders analytics page with correct heading and charts', () => {
    render(<AnalyticsPage />)
    expect(screen.getByText('Analytics')).toBeInTheDocument()
    expect(screen.getByText('View analytics and insights from your quiz performance.')).toBeInTheDocument()
    expect(screen.getByText('Quiz Scores')).toBeInTheDocument()
    expect(screen.getByText('Quiz Completion')).toBeInTheDocument()
    expect(screen.getByText('Total Quizzes Taken')).toBeInTheDocument()
    expect(screen.getByText('Average Score')).toBeInTheDocument()
    expect(screen.getByText('Certificates Earned')).toBeInTheDocument()
  })
}) 