import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import { render } from '@/lib/test-utils'
import ProfilePage from '../page'

describe('ProfilePage', () => {
  it('renders profile page with correct heading and loading state', () => {
    render(<ProfilePage />)
    expect(screen.getByText('Profile')).toBeInTheDocument()
    expect(screen.getByText('View and update your profile information.')).toBeInTheDocument()
    expect(screen.getByText('Loading profile...')).toBeInTheDocument()
  })

  // Optionally, add a test for the Edit Profile button after loading (mock timers if needed)
}) 