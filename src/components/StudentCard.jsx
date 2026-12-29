
import { useState } from "react";
import {
    Button,
    Card,
    Modal
} from "react-bootstrap";

import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

import { deleteStudent } from "../redux/studentSlice";

import './StudentCard.css';

function StudentCard({ student }) {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { isAuthenticated } = useSelector(
        (state) => state.authState
    );

    const [showModal, setShowModal] = useState(false);

    const handleDeleteStudent = () => {

        dispatch(deleteStudent(student.id));

        toast.success("Student deleted successfully!");

        setShowModal(false);

    };

    return (

        <>
            <Card className="h-100 shadow-sm">

                <Card.Img
                    variant="top"
                    src={student.image}
                    className="student-img"
                />

                <Card.Body className="d-flex flex-column">

                    <Card.Title>
                        {student.firstName} {student.lastName}
                    </Card.Title>

                    <Card.Text>
                        <p className="mb-2">Email: {student.email}</p>
                        <p className="mb-2">Age: {student.age}</p>
                        <p className="mb-3">University: {student.university}</p>
                    </Card.Text>

                    <div className="mt-auto d-flex gap-2 flex-wrap">

                        {/* Visible to everyone */}

                        <Button
                            variant="primary"
                            onClick={() => navigate(`/student/${student.id}`)}
                        >
                            View Details
                        </Button>

                        {/* Visible only when logged in */}

                        {isAuthenticated && (
                            <>
                                <Button
                                    variant="warning"
                                    onClick={() => navigate(`/student/edit/${student.id}`)}
                                >
                                    Edit
                                </Button>

                                <Button
                                    variant="danger"
                                    onClick={() => setShowModal(true)}
                                >
                                    Delete
                                </Button>
                            </>
                        )}

                    </div>

                </Card.Body>

            </Card>

            {/* Delete Confirmation Modal */}

            <Modal
                show={showModal}
                onHide={() => setShowModal(false)}
                centered
            >

                <Modal.Header closeButton>

                    <Modal.Title>
                        Delete Student
                    </Modal.Title>

                </Modal.Header>

                <Modal.Body>

                    Are you sure you want to delete{" "}
                    <strong>
                        {student.firstName} {student.lastName}
                    </strong>
                    ?

                    <p className="text-danger mt-2 mb-0">
                        This action cannot be undone.
                    </p>

                </Modal.Body>

                <Modal.Footer>

                    <Button
                        variant="secondary"
                        onClick={() => setShowModal(false)}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="danger"
                        onClick={handleDeleteStudent}
                    >
                        Delete
                    </Button>

                </Modal.Footer>

            </Modal>

        </>

    );

}

export default StudentCard;
