import { Navbar, Nav, Form, FormControl, Button } from "react-bootstrap";
import Logo from "../logo/logo.png";
import { useState } from "react";

const Sidebar = ({ fetch }) => {

    const [artist, setArtist] = useState("")
    const [songs, setSongs] = useState([])

    const test = () => {
        fetch(artist)
    }


    return (
        <div className="sidebar bg-black text-white d-flex flex-column justify-content-between">
            <div>
                <Navbar.Brand href="#">
                    <img src={Logo} alt="Spotify Logo" width="131" height="40" className="m-3" />
                </Navbar.Brand>

                <Nav className="flex-column px-3">
                    <Nav.Link href="#" className="text-white d-flex align-items-center mb-2">
                        <i className="bi bi-house-door-fill me-2" />
                        Home
                    </Nav.Link>
                    <Nav.Link href="#" className="text-white d-flex align-items-center mb-2">
                        <i className="bi bi-book-fill me-2" />
                        Your Library
                    </Nav.Link>

                    <Form className="d-flex mt-3">
                        <FormControl type="search" placeholder="Search" className="me-2" value={artist} onChange={(e) => setArtist(e.target.value)} />
                        <Button variant="outline-light" size="sm" onClick={test}>
                            GO
                        </Button>
                    </Form>
                </Nav>
            </div>

            <div className="px-3 mb-3">
                <Button variant="light" size="sm">
                    Sign Up
                </Button>
                <Button variant="outline-light" className="me-2" size="sm">
                    Login
                </Button>
                <div className="mt-2">
                    <a href="#" className="text-white-50 small me-1">
                        Cookie Policy
                    </a>{" "}
                    |
                    <a href="#" className="text-white-50 small ms-1">
                        Privacy
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;