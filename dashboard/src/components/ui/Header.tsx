import React from 'react';
import styled from 'styled-components';
import { ThemeToggle } from './ThemeToggle';

const Bar = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1.5rem;
  background: ${({ theme }) => theme.palette.surface};
  border-bottom: 1px solid ${({ theme }) => theme.palette.border};
  position: sticky;
  top: 0;
  z-index: 10;
`;

const Clock = styled.div`
  font-family: monospace;
  font-size: 1.1rem;
`;

interface Props {
  toggleTheme: () => void;
  isDark: boolean;
}

export const Header: React.FC<Props> = ({ toggleTheme, isDark }) => {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <Bar>
      <h1 style={{ margin: 0 }}>Awesome Dashboard</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Clock>{time.toLocaleTimeString()}</Clock>
        <ThemeToggle onToggle={toggleTheme} isDark={isDark} />
      </div>
    </Bar>
  );
};