import React from 'react'
import styled from 'styled-components'
import { Header } from '../ui/Header'
import Sidebar from '../ui/Sidebar'

const Shell = styled.div`
  display: grid;
  grid-template-columns: 16rem 1fr;
  grid-template-rows: 64px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main";
  min-height: 100vh;
`;

const HeaderWrap = styled.div`
  grid-area: header;
  z-index: 20;
`;

const SidebarWrap = styled.div`
  grid-area: sidebar;
`;

const Main = styled.main`
  grid-area: main;
  padding: 1rem;
`;

interface Props {
  children: React.ReactNode;
  toggleTheme?: () => void;
  isDark?: boolean;
}

export const AppLayout: React.FC<Props> = ({ children, toggleTheme = () => {}, isDark = false }) => {
  return (
    <Shell>
      <SidebarWrap>
        <Sidebar />
      </SidebarWrap>
      <HeaderWrap>
        <Header toggleTheme={toggleTheme} isDark={isDark} />
      </HeaderWrap>
      <Main>{children}</Main>
    </Shell>
  )
}

export default AppLayout
