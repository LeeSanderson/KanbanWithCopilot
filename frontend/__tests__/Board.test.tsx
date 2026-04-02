import { render, screen, waitFor } from '@testing-library/react';
import Board from '../components/Board';
import { BoardProvider } from '../lib/store';

// Mock the dummy data to make tests predictable
jest.mock('../lib/dummy-data', () => ({
  generateDummyBoard: () => ({
    id: 'main-board',
    columns: [
      {
        id: 'col-backlog',
        title: 'Backlog',
        cards: [
          { id: 'card-1', title: 'Test Card 1', details: 'Test details 1' }
        ]
      },
      {
        id: 'col-todo',
        title: 'To Do',
        cards: [
          { id: 'card-2', title: 'Test Card 2', details: 'Test details 2' }
        ]
      }
    ]
  })
}));

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <BoardProvider>{children}</BoardProvider>
);

describe('Board Component', () => {
  it('renders the main header and title', async () => {
    render(
      <TestWrapper>
        <Board />
      </TestWrapper>
    );

    expect(screen.getByText('Kanban Board')).toBeInTheDocument();
    expect(screen.getByText('Organize your tasks and boost productivity')).toBeInTheDocument();
  });

  it('renders without loading state when dummy data is available', () => {
    render(
      <TestWrapper>
        <Board />
      </TestWrapper>
    );

    // Since dummy data is mocked to load immediately, we should see content right away
    expect(screen.queryByText('Loading your board...')).not.toBeInTheDocument();
  });

  it('renders columns after loading dummy data', async () => {
    render(
      <TestWrapper>
        <Board />
      </TestWrapper>
    );

    // Wait for dummy data to be loaded
    await waitFor(() => {
      expect(screen.getByText('Backlog')).toBeInTheDocument();
    });

    expect(screen.getByText('To Do')).toBeInTheDocument();
    expect(screen.getByText('Test Card 1')).toBeInTheDocument();
    expect(screen.getByText('Test Card 2')).toBeInTheDocument();
  });

  it('displays correct task count in header', async () => {
    render(
      <TestWrapper>
        <Board />
      </TestWrapper>
    );

    await waitFor(() => {
      expect(screen.getByText('2 tasks')).toBeInTheDocument();
    });
  });

  it('renders color indicators in header', async () => {
    render(
      <TestWrapper>
        <Board />
      </TestWrapper>
    );

    const colorIndicators = screen.getAllByRole('generic').filter(el => 
      el.className.includes('bg-[#ecad0a]') || 
      el.className.includes('bg-[#209dd7]') || 
      el.className.includes('bg-[#753991]')
    );

    expect(colorIndicators).toHaveLength(3);
  });

  it('has proper accessibility structure', async () => {
    render(
      <TestWrapper>
        <Board />
      </TestWrapper>
    );

    await waitFor(() => {
      expect(screen.getByRole('banner')).toBeInTheDocument(); // header element
      expect(screen.getByRole('main')).toBeInTheDocument(); // main element
    });
  });
});