import { createSlice } from "@reduxjs/toolkit";

const studentSlice = createSlice({
  name: "students",

  initialState: {
    students: JSON.parse(localStorage.getItem("students")) || [],
  },

  reducers: {
    setStudents: (state, action) => {
      state.students = action.payload;

      localStorage.setItem("students", JSON.stringify(state.students));
    },

    addStudent: (state, action) => {
      state.students.push(action.payload);

      localStorage.setItem("students", JSON.stringify(state.students));
    },

    editStudent: (state, action) => {
      const studentIndex = state.students.findIndex(
        (student) => student.id === action.payload.id,
      );

      if (studentIndex !== -1) {
        state.students[studentIndex] = action.payload;

        localStorage.setItem("students", JSON.stringify(state.students));
      }
    },

    deleteStudent: (state, action) => {
      const studentIndex = state.students.findIndex(
        (student) => student.id === action.payload,
      );

      if (studentIndex !== -1) {
        state.students.splice(studentIndex, 1);

        localStorage.setItem("students", JSON.stringify(state.students));
      }
    },
  },
});

export const { setStudents, addStudent, editStudent, deleteStudent } =
  studentSlice.actions;

export default studentSlice.reducer;
