import { describe, it, expect } from 'vitest'
import { render, screen } from '@/lib/test-utils'
import CertificatesPage from '../page'

describe('CertificatesPage', () => {
  it('renders certificates page with correct heading and sample certificate', () => {
    render(<CertificatesPage />)
    expect(screen.getByText('Certificates')).toBeInTheDocument()
    expect(screen.getByText('View and download your earned certificates.')).toBeInTheDocument()
    expect(screen.getByText('FSSC 22000 Fundamentals')).toBeInTheDocument()
  })

  it('Download PDF button is present and enabled', () => {
    render(<CertificatesPage />)
    const downloadButtons = screen.getAllByRole('button', { name: /download pdf/i })
    expect(downloadButtons.length).toBeGreaterThan(0)
    downloadButtons.forEach((btn) => {
      expect(btn).toBeInTheDocument()
      expect(btn).not.toBeDisabled()
    })
  })
}) 