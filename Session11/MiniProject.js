let students = [
  {
    id: 1,
    name: "Jameson",
    age: 18,
    gpa: 7.6,
    status: "active",
  },
  {
    id: 2,
    name: "Alex",
    age: 20,
    gpa: 9.0,
    status: "active",
  },
  {
    id: 3,
    name: "Benjamin",
    age: 21,
    gpa: 8.3,
    status: "inactive",
  },
  {
    id: 4,
    name: "Lisa",
    age: 22,
    gpa: 9.3,
    status: "inactive",
  },
];

let nextId = 5;

// Case 1
const CreateStudent = () => {
  let name = prompt("Hãy nhập tên: ");
  if (name.trim() === "" || !name) {
    alert("Không để trống tên!");
  }
  let age = +prompt("Nhập tuổi");
  if (age <= 0 || isNaN(age)) {
    alert("Tuổi không hợp lệ!");
  }
  const gpa = parseFloat(prompt("Nhập GPA (0 - 10): "));
  if (isNaN(gpa) || gpa < 0 || gpa > 10) {
    alert("Điểm không hợp lệ!");
  }
  let status = prompt("Nhập trạng thái: ");
  if (status.trim() === "" || (status !== "active" && status !== "inactive")) {
    alert("Trạng thái không hợp lệ!");
  }
  let newStudent = {
    id: nextId++,
    name: name,
    age: age,
    gpa: gpa,
    status: status,
  };
  students.push(newStudent);
  console.log(students);
};

// Case 2
const ReadAllStudents = (students) => {
  let ouput = "Danh Sách \n";
  students.forEach((student) => {
    ouput += `| ID: ${student.id} | NAME: ${student.name} | AGE: ${student.age} | GPA: ${student.gpa} | STATUS: ${student.status} | \n`;
  });
  alert(ouput);
};

// Case 3
const FilterScholarship = () => {
  let listStudent = students.filter((student) => student.gpa > 8.0);
  let ouput = "Danh sách sinh viên đạt học bổng: \n";
  listStudent.forEach((student) => {
    ouput += `| ID: ${student.id} | NAME: ${student.name} | AGE: ${student.age} | GPA: ${student.gpa} | STATUS: ${student.status} | \n`;
  });
  alert(ouput);
};

// Case 4
const UpdateStudent = (findId) => {
  let studenUpdate = students.find((student) => student.id === findId);
  if (!studenUpdate) {
    alert("Không tìm thấy sinh viên ");
  }

  let newname = prompt(`Mời nhập tên mới (${studenUpdate.name}):`);
  if (!newname || newname.trim() === "") {
    alert("Tên không hợp lệ !");
  }

  let newGpa = prompt(`Mời nhập điểm mới (${studenUpdate.gpa}):`);
  if ((newGpa < 0 && newGpa > 10) || isNaN(newGpa)) {
    alert("Điểm không hợp lệ !");
  }

  studenUpdate.name = newname;
  studenUpdate.gpa = newGpa;
  alert("Cập nhật thành công!");
};

// Case 5
const deleteRecord = (findId2) => {
  const id = +prompt("Nhập id muốn xoá");
  const toDelete = students.find((s) => s.id === id);

  if (!toDelete) {
    alert("Không tìm thấy id");
    return;
  }

  students = students.filter((s) => s.id !== id);
  alert("Đã xoá thành công");
  console.table(students);
};

// Case 6
const complianceVerification = () => {
  let under18 = students.some((student) => student.age < 18);
  let allActive = students.every((student) => student.status === "active");
  alert(`
        Có sinh viên nào dưới 18 hay không: ${under18 ? "Có" : "Không"}
        Tất cả sinh viên có active không: ${allActive ? "Có" : "Không"}
        `);
};

// Case 7
const academicStatistics = () => {
  const averageGPA =
    students.reduce((total, student) => total + student.gpa, 0) /
    students.length;
  alert(`Trung bình cộng GPA danh sách sinh viên: ${averageGPA.toFixed(2)}`);
};

// Case 8
const dataNormalization = () => {
  students.map((student) => {
    student.name = student.name.toUpperCase();
  });
};

let choice;

do {
  choice = +prompt(
    `
===== STUDENT MANAGEMENT SYSTEM =====
1. Create Student
2. Read All Students
3. Filter Scholarship Candidates (GPA > 8.0)
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
9. Exit
    `,
  );
  switch (choice) {
    case 1:
      CreateStudent();
      break;
    case 2:
      ReadAllStudents(students);
      break;
    case 3:
      FilterScholarship();
      break;
    case 4:
      let findId = +prompt("Mời nhập ID cần tìm");
      UpdateStudent(findId);
      break;
    case 5:
      const findId2 = +prompt("Nhập id muốn xoá:");
      deleteRecord(findId2);
      break;
    case 6:
      complianceVerification();
      break;
    case 7:
      academicStatistics();
      break;
    case 8:
      dataNormalization();
      break;
    case 9:
      alert("Thoát chương trình!");
      break;

    default:
      alert("Nhập lại lựa chọn!");
      break;
  }
} while (choice !== 9);
