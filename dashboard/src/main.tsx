import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ThemeProvider } from 'styled-components'
import { lightTheme, darkTheme } from './theme/theme'
import App from './App'
import GlobalStyle from './GlobalStyle'

const root = createRoot(document.getElementById('root')!)

const Root = () => {
  const [isDark, setIsDark] = React.useState(false)
  const theme = isDark ? darkTheme : lightTheme

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <App toggleTheme={() => setIsDark(v => !v)} isDark={isDark} />
    </ThemeProvider>
  )
}

root.render(<Root />)
