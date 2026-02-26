import '@testing-library/jest-dom';
import React from 'react';
import { render, screen } from '@testing-library/react';
import { useSelector } from 'react-redux';
import { BasicBacklog } from './Backlog.composition';

jest.mock('react-redux', () => ({
  useSelector: jest.fn(),
}));

const setTasks = (tasks: any[]) => {
  (useSelector as jest.Mock).mockImplementation((selector) =>
    selector({ tasks: { list: tasks } })
  );
};

describe('Backlog', () => {
  it('renders the Backlog heading', () => {
    setTasks([]);
    render(<BasicBacklog />);
    expect(
      screen.getByRole('heading', { name: /backlog/i })
    ).toBeInTheDocument();
  });

  it('renders tasks that are not closed', () => {
    setTasks([
      {
        id: 1,
        title: 'Task A',
        createdBy: 'Alice',
        assignedTo: 'Bob',
        deadline: '2026-02-25',
        status: 'new',
      },
      {
        id: 2,
        title: 'Task B',
        createdBy: 'Sam',
        assignedTo: 'Rita',
        deadline: '2026-02-26',
        status: 'active',
      },
    ]);
    render(<BasicBacklog />);

    expect(screen.getByText('Task A')).toBeInTheDocument();
    expect(screen.getByText('Task B')).toBeInTheDocument();
  });

  it('does not render closed tasks', () => {
    setTasks([
      {
        id: 3,
        title: 'Closed Task',
        createdBy: 'Chris',
        assignedTo: 'Nina',
        deadline: '2026-02-27',
        status: 'closed',
      },
    ]);
    render(<BasicBacklog />);

    expect(screen.queryByText('Closed')).not.toBeInTheDocument();
  });

  it('shows empty state when no backlog tasks exist', () => {
    setTasks([
      {
        id: 4,
        title: 'Only Closed',
        createdBy: 'Tom',
        assignedTo: 'Jane',
        deadline: '2026-02-28',
        status: 'closed',
      },
    ]);
    render(<BasicBacklog />);

    expect(
      screen.getByText(/no tasks in backlog/i)
    ).toBeInTheDocument();
  });
});