import React from 'react'
import styled from 'styled-components'

const Aside = styled.aside`
  width: 16rem;
  background: ${({ theme }) => theme.palette.surface};
  border-right: 1px solid ${({ theme }) => theme.palette.border};
  height: calc(100vh - 64px);
  padding: 1rem;
  position: sticky;
  top: 64px;
  overflow: auto;
`;

const Brand = styled.div`
  font-weight: 700;
  margin-bottom: 1rem;
`;

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const NavItem = styled.a`
  color: ${({ theme }) => theme.palette.text};
  text-decoration: none;
  padding: 0.5rem;
  border-radius: 0.5rem;
  &:hover { background: ${({ theme }) => theme.palette.border}; }
`;

export const Sidebar: React.FC = () => (
  <Aside>
    <Brand>My App</Brand>
    <Nav>
      <NavItem href="#">Home</NavItem>
      <NavItem href="#">Pages</NavItem>
      <NavItem href="#">Settings</NavItem>
    </Nav>
  </Aside>
)

export default Sidebar
