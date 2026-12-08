import { describe, test, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import AppLayout from '@/components/layout/AppLayout'

vi.mock('@/components/layout/Navbar', () => ({ default: () => null }))

const noindexTags = () => [...document.head.querySelectorAll('meta[name="robots"]')].filter((tag) => tag.getAttribute('content')?.includes('noindex'))

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="*" element={null} />
        </Route>
      </Routes>
    </MemoryRouter>
  )
}

describe('AppLayout', () => {
  test.each(['/dashboard', '/create', '/telegram', '/profile'])('asks search engines not to index %s', (path) => {
    const { unmount } = renderAt(path)
    expect(noindexTags()).toHaveLength(1)
    unmount()
    expect(noindexTags()).toHaveLength(0)
  })

  test('leaves the home page indexable', () => {
    renderAt('/')
    expect(noindexTags()).toHaveLength(0)
  })
})
