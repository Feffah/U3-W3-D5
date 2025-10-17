import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

const NavbarComponent = () => {
    return (
        <Navbar expand="lg" className="d-flex">
            <Container className="justify-content-center">
                <Navbar.Collapse className="justify-content-center">
                    <Nav className="me-auto">
                        <Nav.Link href="#">TRENDING</Nav.Link>
                        <Nav.Link href="#">PODCAST</Nav.Link>
                        <Nav.Link href="#">MOODS AND GENRES</Nav.Link>
                        <Nav.Link href="#">NEW RELEASES</Nav.Link>
                        <Nav.Link href="#">DISCOVER</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};
export default NavbarComponent;