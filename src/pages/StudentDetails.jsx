
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
    Container,
    Row,
    Col,
    Card,
    Button,
    ListGroup
} from "react-bootstrap";

function StudentDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const student = useSelector((state) =>
        state.studentState.students.find(
            (item) => item.id === Number(id)
        )
    );

    if (!student) {
        return (
            <Container className="mt-5">
                <h4>Student not found</h4>
                <Button onClick={() => navigate("/")}>
                    Back to Students
                </Button>
            </Container>
        );
    }

    return (
        <Container className="mt-5">
            <Card className="shadow p-4">
                <h3>Student Details</h3>

                <div className="d-flex justify-content-end mb-5">
                    <Button
                        variant="secondary"
                        onClick={() => navigate("/")}
                    >
                        Back
                    </Button>
                </div>

                <Row className="align-items-start">

                    <Col md={5} className="text-center">

                        <Card.Img
                            src={student.image}
                            style={{
                                width: "180px",
                                height: "180px",
                                objectFit: "cover",
                                borderRadius: "50%"
                            }}
                        />

                        <h4 className="mt-3">
                            {student.firstName} {student.lastName}
                        </h4>

                        <p>{student.email}</p>
                    </Col>

                    <Col md={6} className="offset-md-1">



                        <ListGroup className="mb-4">
                            <ListGroup.Item>
                                <strong>Age:</strong> {student.age}
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>Email:</strong> {student.email}
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>Phone:</strong> {student.phone}
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>Date of Birth:</strong> {student.birthDate}
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>University:</strong> {student.university}
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>Address:</strong> {student.address?.address}
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>City:</strong> {student.address?.city}
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>State:</strong> {student.address?.state}
                            </ListGroup.Item>

                            <ListGroup.Item>
                                <strong>Country:</strong> {student.address?.country}
                            </ListGroup.Item>
                        </ListGroup>

                    </Col>

                </Row>
            </Card>
        </Container>
    );
}

export default StudentDetails;
