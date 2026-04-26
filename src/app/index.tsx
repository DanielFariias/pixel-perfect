import { ThemeProvider } from 'next-themes'

import { Toaster } from '@/components/ui/sonner'
import { HomePage } from '@/pages/home/home-page'

export function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <HomePage />
      <Toaster richColors closeButton position="top-center" />
    </ThemeProvider>
  )
}
