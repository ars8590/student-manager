
import {
    Col,
    Container,
    Form,
    Row,
    Pagination,
    InputGroup,
    Button
} from "react-bootstrap";

import StudentCard from "../components/StudentCard";
import { useSelector } from "react-redux";
import { useState, useMemo, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function Home() {

    const { students } = useSelector(
        (state) => state.studentState
    );

    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("");
    const [selectedUniversity, setSelectedUniversity] = useState("");
    const [currentPageNumber, setCurrentPageNumber] = useState(1);
    const [studentsPerPage, setStudentsPerPage] = useState(8);

    const searchRef = useRef(null);

    const universities = [
        ...new Set(
            students.map((student) => student.university)
        )
    ].filter(Boolean);

    const filteredStudents = useMemo(() => {

        return students
            .filter((student) => {

                const fullName =
                    `${student.firstName} ${student.lastName}`.toLowerCase();

                const matchesSearch =
                    fullName.includes(search.toLowerCase()) ||
                    student.email.toLowerCase().includes(search.toLowerCase());

                const matchesUniversity =
                    selectedUniversity === "" ||
                    student.university === selectedUniversity;

                return matchesSearch && matchesUniversity;

            })
            .sort((a, b) => {

                switch (sortBy) {

                    case "name-asc":
                        return a.firstName.localeCompare(b.firstName);

                    case "name-desc":
                        return b.firstName.localeCompare(a.firstName);

                    case "age-low":
                        return a.age - b.age;

                    case "age-high":
                        return b.age - a.age;

                    default:
                        return 0;
                }

            });

    }, [search, sortBy, students, selectedUniversity]);

    const totalStudents = filteredStudents.length;

    const totalPages = Math.ceil(totalStudents / studentsPerPage);

    const indexOfLastStudent = currentPageNumber * studentsPerPage;

    const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;

    const currentStudents = filteredStudents.slice(
        indexOfFirstStudent,
        indexOfLastStudent
    );

    useEffect(() => {

        setCurrentPageNumber(1);

    }, [search, sortBy, studentsPerPage, selectedUniversity]);

    useEffect(() => {

        searchRef.current.focus();

    }, []);

    const handleClearSearch = () => {

        setSearch("");
        searchRef.current.focus();

    };

    return (

        <Container>

            <Row className="mt-4 align-items-center">

                <Col md={3}>
                    <h4>Students</h4>
                </Col>

                <Col md={4}>

                    <InputGroup className="mb-3">

                        <Form.Control
                            ref={searchRef}
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search by name or email..."
                        />

                        <Button
                            variant="outline-secondary"
                            onClick={handleClearSearch}
                        >
                            Clear
                        </Button>

                    </InputGroup>

                </Col>

                <Col md={3}>

                    <Form.Select
                        className="mb-3"
                        value={selectedUniversity}
                        onChange={(e) => setSelectedUniversity(e.target.value)}
                    >

                        <option value="">All Universities</option>

                        {universities.map((university) => (

                            <option key={university} value={university}>
                                {university}
                            </option>

                        ))}

                    </Form.Select>

                </Col>

                <Col md={2}>

                    <Form.Select
                        className="mb-3"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >

                        <option value="">Sort By</option>

                        <option value="name-asc">
                            Name: A to Z
                        </option>

                        <option value="name-desc">
                            Name: Z to A
                        </option>

                        <option value="age-low">
                            Age: Low to High
                        </option>

                        <option value="age-high">
                            Age: High to Low
                        </option>

                    </Form.Select>

                </Col>

            </Row>

            <Row className="mb-3">

                <Col className="d-flex justify-content-end">

                    <Button
                        as={Link}
                        to="/student/add"
                        variant="primary"
                    >
                        Add Student
                    </Button>

                </Col>

            </Row>

      
            {currentStudents.length > 0 ? (

                <Row>

                    {currentStudents.map((student) => (

                        <Col
                            md={4}
                            lg={3}
                            className="mb-4"
                            key={student.id}
                        >

                            <StudentCard student={student} />

                        </Col>

                    ))}

                </Row>

            ) : (

                <Row>

                    <Col>

                        <h4 className="text-center mt-5">
                            Students not found!
                        </h4>

                    </Col>

                </Row>

            )}

   
            {totalPages > 1 && (

                <Row className="my-4">

                    <Col className="d-flex justify-content-end">

                        <Pagination>

                            <Pagination.First
                                disabled={currentPageNumber === 1}
                                onClick={() => setCurrentPageNumber(1)}
                            />

                            <Pagination.Prev
                                disabled={currentPageNumber === 1}
                                onClick={() => setCurrentPageNumber(currentPageNumber - 1)}
                            />

                            {Array.from(
                                { length: totalPages },
                                (_, i) => i + 1
                            ).map((page) => (

                                <Pagination.Item
                                    active={currentPageNumber === page}
                                    onClick={() => setCurrentPageNumber(page)}
                                    key={page}
                                >
                                    {page}
                                </Pagination.Item>

                            ))}

                            <Pagination.Next
                                disabled={currentPageNumber === totalPages}
                                onClick={() => setCurrentPageNumber(currentPageNumber + 1)}
                            />

                            <Pagination.Last
                                disabled={currentPageNumber === totalPages}
                                onClick={() => setCurrentPageNumber(totalPages)}
                            />

                        </Pagination>

                    </Col>

                </Row>

            )}

        </Container>

    );

}

export default Home;
