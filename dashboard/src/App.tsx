import React from 'react'
import { AppLayout } from './components/layout/AppLayout'

interface Props {
  toggleTheme: () => void;
  isDark: boolean;
}

const App: React.FC<Props> = ({ toggleTheme, isDark }) => {
  return (
    <AppLayout toggleTheme={toggleTheme} isDark={isDark}>
      {/* Pages will be rendered here. Replace with your router / page components */}
      <div>Welcome — create pages and render them here.</div>
    </AppLayout>
  )
}

export default App