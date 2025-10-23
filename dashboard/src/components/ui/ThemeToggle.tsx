import React from 'react';
import styled from 'styled-components';

const Switch = styled.label`
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;

  input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: absolute;
    cursor: pointer;
    top: 0; left: 0; right: 0; bottom: 0;
    background: ${({ theme }) => theme.palette.border};
    transition: .3s;
    border-radius: 34px;
  }

  .slider:before {
    position: absolute;
    content: "";
    height: 18px;
    width: 18px;
    left: 3px;
    bottom: 3px;
    background: white;
    transition: .3s;
    border-radius: 50%;
  }

  input:checked + .slider {
    background: ${({ theme }) => theme.palette.primary};
  }

  input:checked + .slider:before {
    transform: translateX(20px);
  }
`;

interface Props {
  onToggle: () => void;
  isDark: boolean;
}

export const ThemeToggle: React.FC<Props> = ({ onToggle, isDark }) => (
  <Switch>
    <input type="checkbox" checked={isDark} onChange={onToggle} />
    <span className="slider" />
  </Switch>
);