import '@testing-library/jest-dom';
import {render,screen}  from "@testing-library/react";
import { BasicNavBar } from "./NavBar.composition";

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
})