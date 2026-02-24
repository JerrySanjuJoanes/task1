import '@testing-library/jest-dom';
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BasicSidePanel } from './SidePanel.composition';
import { usePathname, useRouter } from 'next/navigation';

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
  usePathname: jest.fn(),
}));

const mockPush = jest.fn();

const setPath = (path: string) => {
  (usePathname as jest.Mock).mockReturnValue(path);
  (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
};

describe('SidePanel', () => {
  beforeEach(() => {
    mockPush.mockClear();
    setPath('/boards');
  });

  it('renders all menu items', () => {
    render(<BasicSidePanel />);
    const labels = [
      'Boards',
      'Backlog',
      'Todo',
      'Queries',
      'Delivery Plans',
      'Analytic view',
      'Portfolio',
    ];
    labels.forEach((label) => {
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  });

  it('highlights the selected item based on pathname', () => {
    setPath('/todo');
    render(<BasicSidePanel />);
    const todo = screen.getByText('Todo');
    const button = todo.closest('.MuiListItemButton-root');
    expect(button).toHaveClass('Mui-selected');
  });

  it('navigates when a menu item is clicked', () => {
    render(<BasicSidePanel />);
    fireEvent.click(screen.getByText('Boards'));
    expect(mockPush).toHaveBeenCalledWith('/boards');
  });
});