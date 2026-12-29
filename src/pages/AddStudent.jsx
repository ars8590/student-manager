
import { Col, Container, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import * as formik from 'formik';
import * as yup from 'yup';

import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { toast } from 'react-toastify';

import { addStudent } from '../redux/studentSlice';

function AddStudent() {

    const { Formik } = formik;

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { students } = useSelector(
        (state) => state.studentState
    );

    const isEmailExists = (email) => {
        return students.some((item) =>
            item.email.toLowerCase() === email.toLowerCase()
        );
    };


    const schema = yup.object().shape({

        firstName: yup.string()
            .trim()
            .required("Please enter first name"),

        lastName: yup.string()
            .trim()
            .required("Please enter last name"),

        email: yup.string()
            .email("Enter a valid email")
            .required("Please enter email")
            .test(
                "unique-email",
                "This email is already registered",
                function (value) {
                    if (!value) return true;
                    return !isEmailExists(value);
                }
            ),

        age: yup.number()
            .typeError("Please enter age")
            .required("Please enter age")
            .min(1, "Age must be at least 1")
            .max(100, "Age must be below 100")
            .integer("Enter a whole number"),

        phone: yup.string()
            .matches(
                /^\+?[0-9]{10,15}$/,
                "Enter a valid phone number"
            )
            .required("Please enter phone number"),

        university: yup.string()
            .trim()
            .required("Please enter university"),

        birthDate: yup.string()
            .required("Please enter date of birth")
            .test(
                "valid-date",
                "Date of birth cannot be in the future",
                (value) => {
                    if (!value) return true;
                    return new Date(value) <= new Date();
                }
            ),

        image: yup.string()
            .url("Enter a valid image URL")
            .required("Please enter image URL")

    });

  
    const handleStudentSubmit = (values) => {

        const newStudent = {
            ...values,
            firstName: values.firstName.trim(),
            lastName: values.lastName.trim(),
            email: values.email.trim(),
            id: Date.now(),
            address: {
                address: "",
                city: "",
                state: "",
                country: ""
            }
        };

        dispatch(addStudent(newStudent));

        toast.success("Student registered successfully!");

        navigate("/students");

    };

    return (

        <Container className="mt-4 mb-5">

            <Row className="justify-content-center">

                <Col md={6}>

                    <h4 className="text-center mb-4">
                        Student Registration
                    </h4>

                    <Formik
                        validationSchema={schema}
                        onSubmit={handleStudentSubmit}
                        initialValues={{
                            firstName: "",
                            lastName: "",
                            email: "",
                            age: "",
                            phone: "",
                            university: "",
                            birthDate: "",
                            image: ""
                        }}
                    >

                        {({
                            handleSubmit,
                            handleChange,
                            handleBlur,
                            values,
                            touched,
                            errors,
                            isSubmitting
                        }) => (

                            <Form noValidate onSubmit={handleSubmit}>

                                {/* First Name */}
                                <Form.Group className="mb-3">

                                    <Form.Label>First Name</Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="firstName"
                                        placeholder="Enter first name"
                                        value={values.firstName}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.firstName && !!errors.firstName}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.firstName}
                                    </Form.Control.Feedback>

                                </Form.Group>

                                {/* Last Name */}
                                <Form.Group className="mb-3">

                                    <Form.Label>Last Name</Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="lastName"
                                        placeholder="Enter last name"
                                        value={values.lastName}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.lastName && !!errors.lastName}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.lastName}
                                    </Form.Control.Feedback>

                                </Form.Group>

                                {/* Email */}
                                <Form.Group className="mb-3">

                                    <Form.Label>Email</Form.Label>

                                    <Form.Control
                                        type="email"
                                        name="email"
                                        placeholder="Enter email"
                                        value={values.email}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.email && !!errors.email}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.email}
                                    </Form.Control.Feedback>

                                </Form.Group>

                                {/* Age */}
                                <Form.Group className="mb-3">

                                    <Form.Label>Age</Form.Label>

                                    <Form.Control
                                        type="number"
                                        name="age"
                                        placeholder="Enter age"
                                        value={values.age}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.age && !!errors.age}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.age}
                                    </Form.Control.Feedback>

                                </Form.Group>

                                {/* Phone */}
                                <Form.Group className="mb-3">

                                    <Form.Label>Phone</Form.Label>

                                    <Form.Control
                                        type="tel"
                                        name="phone"
                                        placeholder="Enter phone number"
                                        value={values.phone}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.phone && !!errors.phone}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.phone}
                                    </Form.Control.Feedback>

                                </Form.Group>

                                {/* University */}
                                <Form.Group className="mb-3">

                                    <Form.Label>University</Form.Label>

                                    <Form.Control
                                        type="text"
                                        name="university"
                                        placeholder="Enter university"
                                        value={values.university}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.university && !!errors.university}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.university}
                                    </Form.Control.Feedback>

                                </Form.Group>

                                {/* Date of Birth */}
                                <Form.Group className="mb-3">

                                    <Form.Label>Date of Birth</Form.Label>

                                    <Form.Control
                                        type="date"
                                        name="birthDate"
                                        value={values.birthDate}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.birthDate && !!errors.birthDate}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.birthDate}
                                    </Form.Control.Feedback>

                                </Form.Group>

                                {/* Image */}
                                <Form.Group className="mb-3">

                                    <Form.Label>Image URL</Form.Label>

                                    <Form.Control
                                        type="url"
                                        name="image"
                                        placeholder="Enter image URL"
                                        value={values.image}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        isInvalid={touched.image && !!errors.image}
                                    />

                                    <Form.Control.Feedback type="invalid">
                                        {errors.image}
                                    </Form.Control.Feedback>

                                </Form.Group>

                                <div className="d-flex gap-2">

                                    <Button
                                        variant="dark"
                                        type="submit"
                                        disabled={isSubmitting}
                                    >
                                        Register Student
                                    </Button>

                                    <Button
                                        variant="secondary"
                                        onClick={() => navigate("/students")}
                                    >
                                        Cancel
                                    </Button>

                                </div>

                            </Form>

                        )}

                    </Formik>

                </Col>

            </Row>

        </Container>

    );

}

export default AddStudent;
