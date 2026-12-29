
import { Container, Navbar, Nav, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { userLogout } from "../redux/authSlice";

function Header() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { isAuthenticated, user } = useSelector(
        (state) => state.authState
    );

    const handleLogout = () => {

        dispatch(userLogout());

        toast.success("Logged out successfully!");

        navigate("/");
    };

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
                            Home
                        </Nav.Link>

                        {isAuthenticated ? (

                            <>

                                <Nav.Link as={Link} to="/dashboard">
                                    Dashboard
                                </Nav.Link>

                               

                                <span className="text-white mx-3">
                                    {user?.fullName}
                                </span>

                                <Button
                                    variant="outline-light"
                                    onClick={handleLogout}
                                    className="ms-lg-2"
                                >
                                    Logout
                                </Button>

                            </>

                        ) : (

                            <>

                                <Nav.Link as={Link} to="/login">
                                    Login
                                </Nav.Link>

                                <Button
                                    as={Link}
                                    to="/register"
                                    variant="primary"
                                    className="ms-lg-2"
                                >
                                    Register
                                </Button>

                            </>

                        )}

                    </Nav>

                </Navbar.Collapse>

            </Container>

        </Navbar>

    );
}

export default Header;
