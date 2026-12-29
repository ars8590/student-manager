
import { Container, Navbar, Nav, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Header() {

    return (

        <Navbar bg="dark" variant="dark" expand="lg">

            <Container>

                <Navbar.Brand as={Link} to="/">
                    Student Management
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbar-nav" />

                <Navbar.Collapse id="navbar-nav">

                    <Nav className="ms-auto align-items-center">

                        <Nav.Link as={Link} to="/">
                            Dashboard
                        </Nav.Link>

                        <Nav.Link as={Link} to="/students">
                            Student List
                        </Nav.Link>

                 

                    </Nav>

                </Navbar.Collapse>

            </Container>

        </Navbar>

    );

}

export default Header;
