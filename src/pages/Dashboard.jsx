
import { Card, Col, Container, Row, Button, Table, ProgressBar } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

function Dashboard() {

    const { students } = useSelector(
        (state) => state.studentState
    );

    const navigate = useNavigate();

    const totalStudents = students.length;

    const totalUniversities = new Set(
        students.map((student) => student.university)
    ).size;

    const averageAge = totalStudents
        ? Math.round(
            students.reduce((total, student) => total + Number(student.age), 0) / totalStudents
        )
        : 0;

    const maleStudents = students.filter(
        (student) => student.gender === "male"
    ).length;

    const femaleStudents = students.filter(
        (student) => student.gender === "female"
    ).length;

  

    return (

        <Container fluid className="p-4 bg-light min-vh-100">

            <Row className="align-items-center mb-4">

                <Col>
                    <h3 className="fw-bold mb-1">
                        Dashboard
                    </h3>

                    <p className="text-muted mb-0">
                        Welcome to Student Management System
                    </p>
                </Col>

                <Col xs="auto">

                    <Button
                        as={Link}
                        to="/student/add"
                        variant="dark"
                    >
                        + Add Student
                    </Button>

                </Col>

            </Row>

            <Row className="g-3 mb-4">

                <Col xl={3} md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body>
                            <p className="text-muted mb-2">
                                Total Students
                            </p>

                            <h2 className="fw-bold mb-1">
                                {totalStudents}
                            </h2>

                            <small className="text-success">
                                Registered students
                            </small>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xl={3} md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body>
                            <p className="text-muted mb-2">
                                Universities
                            </p>

                            <h2 className="fw-bold mb-1">
                                {totalUniversities}
                            </h2>

                            <small className="text-primary">
                                Different universities
                            </small>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xl={3} md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body>
                            <p className="text-muted mb-2">
                                Average Age
                            </p>

                            <h2 className="fw-bold mb-1">
                                {averageAge}
                            </h2>

                            <small className="text-info">
                                Years
                            </small>
                        </Card.Body>
                    </Card>
                </Col>

                <Col xl={3} md={6}>
                    <Card className="border-0 shadow-sm h-100">
                        <Card.Body>
                            <p className="text-muted mb-2">
                                Gender Distribution
                            </p>

                            <h2 className="fw-bold mb-1">
                                {maleStudents} / {femaleStudents}
                            </h2>

                            <small className="text-muted">
                                Male / Female
                            </small>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>

            <Row className="g-3 mb-4">

                <Col lg={7}>

                    <Card className="border-0 shadow-sm h-100">

                        <Card.Body>

                            <h5 className="fw-bold mb-4">
                                Student Gender Distribution
                            </h5>

                            <div className="d-flex justify-content-between mb-2">
                                <span>Male Students</span>
                                <span>{maleStudents}</span>
                            </div>

                            <ProgressBar
                                now={totalStudents ? (maleStudents / totalStudents) * 100 : 0}
                                variant="primary"
                                className="mb-4"
                            />

                            <div className="d-flex justify-content-between mb-2">
                                <span>Female Students</span>
                                <span>{femaleStudents}</span>
                            </div>

                            <ProgressBar
                                now={totalStudents ? (femaleStudents / totalStudents) * 100 : 0}
                                variant="success"
                            />

                        </Card.Body>

                    </Card>

                </Col>

                <Col lg={5}>

                    <Card className="border-0 shadow-sm h-100">

                        <Card.Body>

                            <h5 className="fw-bold mb-3">
                                Quick Actions
                            </h5>

                            <Button
                                variant="dark"
                                className="w-100 mb-3"
                                onClick={() => navigate("/student/add")}
                            >
                                Register New Student
                            </Button>

                            <Button
                                variant="outline-dark"
                                className="w-100"
                                onClick={() => navigate("/students")}
                            >
                                View All Students
                            </Button>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

        


        </Container>

    );

}

export default Dashboard;
