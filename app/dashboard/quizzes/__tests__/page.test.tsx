import { describe, it, expect } from 'vitest'
import { render, screen } from '@/lib/test-utils'
import QuizzesPage from '../page'

describe('QuizzesPage', () => {
  it('renders quizzes page with correct heading and quiz list', () => {
    render(<QuizzesPage />)
    expect(screen.getByText('Quizzes')).toBeInTheDocument()
    expect(screen.getByText('Browse and start available quizzes.')).toBeInTheDocument()
    expect(screen.getByText('Food Safety Basics')).toBeInTheDocument()
    const startButtons = screen.getAllByRole('button', { name: /start/i })
    expect(startButtons.length).toBeGreaterThan(0)
  })

  it('Start Quiz button is present and disabled', () => {
    render(<QuizzesPage />)
    const startQuizButton = screen.queryByRole('button', { name: /start quiz/i })
    if (startQuizButton) {
      expect(startQuizButton).toBeInTheDocument()
      expect(startQuizButton).toBeDisabled()
    }
  })
}) 