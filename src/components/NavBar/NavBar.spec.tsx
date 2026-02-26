import '@testing-library/jest-dom';
import {fireEvent, render,screen}  from "@testing-library/react";
import { BasicNavBar } from "./NavBar.composition";

const mockReplace = jest.fn();
jest.mock("next/navigation", () => ({
  useRouter: () => ({
    replace: mockReplace,
    push: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
    prefetch: jest.fn(),
  }),
  usePathname: () => "/boards",
}));

describe('Navbar Component', () => {
    it('should render navbar Text',()=>{
        render(<BasicNavBar/>);
        const navbar = screen.getByText(/Project Dashboard/i)
        expect(navbar).toBeInTheDocument();
    });
    it ('should render account icon',()=>{
        render(<BasicNavBar/>);
        const icon =  screen.getByTestId('AccountCircleIcon');
        expect(icon).toBeInTheDocument();
    });
     it ('should render navbar  as banner',()=>{
        render(<BasicNavBar/>);
        const nav =  screen.getByRole('banner');
        expect(nav).toBeInTheDocument();
    });

    it("should logout when logout button is clicked", () => {
    sessionStorage.setItem("token", "test-token");
    render(<BasicNavBar/>);

    fireEvent.click(screen.getByText("Logout"));

    expect(sessionStorage.getItem("token")).toBeNull();
    expect(mockReplace).toHaveBeenCalledWith("/login");
  });
})