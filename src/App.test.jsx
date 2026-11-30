import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it("affiche le titre d'accueil", () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /get started/i })).toBeInTheDocument()
  })

  it('incrémente le compteur au clic', async () => {
    render(<App />)
    const bouton = screen.getByRole('button', { name: /count is 0/i })

    await userEvent.click(bouton)

    expect(screen.getByRole('button', { name: /count is 1/i })).toBeInTheDocument()
  })
})
