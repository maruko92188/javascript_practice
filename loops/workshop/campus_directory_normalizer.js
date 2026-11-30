const rawData = {
  "Computer Science": {
    Dept_code: "CSE",
    programs: [
      {
        id: "CSE101",
        name: "Database Management System",
        room: "405",
        instructors: [
          { id: "INS001", name: "Alejandro", email: "alejandro@example.com", officeHours: "Sun-Tue 10AM-12PM" },
          { id: "INS002", name: "Kenji", officeHours: null },
        ],
      },
      {
        id: "CSE102",
        name: "Data Structures",
        room: null,
        instructors: [
          { id: "INS003", name: "Fatima", email: "fatima@example.com", officeHours: "Mon-Wed 10AM-2PM" },
        ],
      },
      {
        id: "CSE103",
        name: "Operating Systems",
        room: "401",
        instructors: [
          { id: "INS005", name: "Wei", email: "wei@example.com", officeHours: "Thu 1PM-3PM" },
        ],
      },
    ],
  },
  "Business Administration": {
    Dept_code: "BBA",
    programs: [
      {
        id: "BBA101",
        name: "Financial Accounting",
        room: "201",
        instructors: [{ id: "INS004", name: "Sofia", email: "sofia@example.com" }],
      },
      {
        id: "BBA102",
        name: "Marketing Management",
        room: "204",
        instructors: [
          { id: "INS006", name: "Robin", email: "robin@example.com", officeHours: "Tue-Thu 9AM-11AM" },
        ],
      },
      {
        id: "BBA103",
        name: "Business Law",
        room: "203",
        instructors: [
          { id: "INS007", name: "Priya", email: "priya@example.com", officeHours: "Mon 2PM-4PM" },
        ],
      },
    ],
  },
};

// ループでネストの奥まで探す
// function getInstructorByEmail(email) {
//   for (const dept in rawData) {
//     const programs = rawData[dept].programs;

//     for (const program of programs) {
//       for (const instructor of program["instructors"]) {
//         if (instructor.email === email) {
//           return instructor.name; 
//         }
//       }
//     }
//   }
//   return null;
// }

// rawDataを正規化する
function normalizeDirectory(rawData) {
  const departmentsById = {};
  const programsById = {};
  const instructorsById = {};
  const instructorsByEmail = {};

  const departmentEntries = Object.entries(rawData);

  for (let i = 0; i < departmentEntries.length; i++) {

    const [departmentName, departmentData] = departmentEntries[i];

    const departmentId = departmentData.Dept_code || `dept-${i + 1}`;

    departmentsById[departmentId] = {
      id: departmentId,
      code: departmentData.Dept_code,
      name: departmentName,
      programIds: [],
    };

    for (let j = 0; j < departmentData.programs.length; j++) {
      const program = departmentData.programs[j];

      programsById[program.id] = {
        ...program,
        departmentId,
      };

      departmentsById[departmentId].programIds.push(program.id);
      for (let k = 0; k < program.instructors.length; k++) {
        const instructor = program.instructors[k];

        instructorsById[instructor.id] = {
          ...instructor,
          programId: program.id,
          departmentId,
        };

        if (instructor.email) {
          instructorsByEmail[instructor.email] = instructor.id;
        }
      }
    }
  }

  return {
    departmentsById,
    programsById,
    instructorsById,
    instructorsByEmail,
  };
}

// departmentsById
// {
//   CSE: {
//     id: "CSE",
//     code: "CSE",
//     name: "Computer Science",
//     programIds: ["CSE101", "CSE102", "CSE103"],
//   },
//   BBA: {
//     id: "BBA",
//     code: "BBA",
//     name: "Business Administration",
//     programIds: ["BBA101", "BBA102", "BBA103"],
//   },
// }

// programsById
// {
//   CSE101: {
//     id: "CSE101",
//     name: "Database Management System",
//     room: "405",
//     instructors: [
//       { id: "INS001", name: "Alejandro", email: "alejandro@example.com", officeHours: "Sun-Tue 10AM-12PM" },
//       { id: "INS002", name: "Kenji", officeHours: null },
//     ],
//     departmentId: "CSE",
//   },
//   CSE102: {
//     id: "CSE102",
//     name: "Data Structures",
//     room: null,
//     instructors: [
//       { id: "INS003", name: "Fatima", email: "fatima@example.com", officeHours: "Mon-Wed 10AM-2PM" },
//     ],
//     departmentId: "CSE",
//   },
//   CSE103: {
//     id: "CSE103",
//     name: "Operating Systems",
//     room: "401",
//     instructors: [
//       { id: "INS005", name: "Wei", email: "wei@example.com", officeHours: "Thu 1PM-3PM" },
//     ],
//     departmentId: "CSE",
//   },
//   BBA101: {
//     id: "BBA101",
//     name: "Financial Accounting",
//     room: "201",
//     instructors: [
//       { id: "INS004", name: "Sofia", email: "sofia@example.com" },
//     ],
//     departmentId: "BBA",
//   },
//   BBA102: {
//     id: "BBA102",
//     name: "Marketing Management",
//     room: "204",
//     instructors: [
//       { id: "INS006", name: "Robin", email: "robin@example.com", officeHours: "Tue-Thu 9AM-11AM" },
//     ],
//     departmentId: "BBA",
//   },
//   BBA103: {
//     id: "BBA103",
//     name: "Business Law",
//     room: "203",
//     instructors: [
//       { id: "INS007", name: "Priya", email: "priya@example.com", officeHours: "Mon 2PM-4PM" },
//     ],
//     departmentId: "BBA",
//   },
// }

// instructorsById
// {
//   INS001: {
//     id: "INS001",
//     name: "Alejandro",
//     email: "alejandro@example.com",
//     officeHours: "Sun-Tue 10AM-12PM",
//     programId: "CSE101",
//     departmentId: "CSE",
//   },
//   INS002: {
//     id: "INS002",
//     name: "Kenji",
//     officeHours: null,
//     programId: "CSE101",
//     departmentId: "CSE",
//   },
//   INS003: {
//     id: "INS003",
//     name: "Fatima",
//     email: "fatima@example.com",
//     officeHours: "Mon-Wed 10AM-2PM",
//     programId: "CSE102",
//     departmentId: "CSE",
//   },
//   INS005: {
//     id: "INS005",
//     name: "Wei",
//     email: "wei@example.com",
//     officeHours: "Thu 1PM-3PM",
//     programId: "CSE103",
//     departmentId: "CSE",
//   },
//   INS004: {
//     id: "INS004",
//     name: "Sofia",
//     email: "sofia@example.com",
//     programId: "BBA101",
//     departmentId: "BBA",
//   },
//   INS006: {
//     id: "INS006",
//     name: "Robin",
//     email: "robin@example.com",
//     officeHours: "Tue-Thu 9AM-11AM",
//     programId: "BBA102",
//     departmentId: "BBA",
//   },
//   INS007: {
//     id: "INS007",
//     name: "Priya",
//     email: "priya@example.com",
//     officeHours: "Mon 2PM-4PM",
//     programId: "BBA103",
//     departmentId: "BBA",
//   },
// }

// instructorsByEmail
// {
//   "alejandro@example.com": "INS001",
//   "fatima@example.com": "INS003",
//   "wei@example.com": "INS005",
//   "sofia@example.com": "INS004",
//   "robin@example.com": "INS006",
//   "priya@example.com": "INS007",
// }

const normalizedData = normalizeDirectory(rawData);


function getInstructorByEmail(email, normalizedData) {
  const instructorId = normalizedData.instructorsByEmail[email];

  if (!instructorId) {
    return "Instructor not found";
  }

  const instructor = normalizedData.instructorsById[instructorId];
  const department = normalizedData.departmentsById[instructor.departmentId];

  return {
    name: instructor.name ?? "Unknown Instructor",
    officeHours: instructor.officeHours ?? "Not Available",
    department: department.name ?? "Unknown Department",
  };
}


function listRoomsByBuilding(buildingCode, normalizedData) {

  const programValues = Object.values(normalizedData.programsById);
  const rooms = [];

  for (let i = 0; i < programValues.length; i++) {
    const program = programValues[i];
    const department = normalizedData.departmentsById[program.departmentId];

    if (department.code === buildingCode && program.room != null) {
      rooms.push(program.room);
    }
  }

  rooms.sort();
  return rooms;
}


function renderDirectorySummary(normalizedData) {
  const departments = Object.keys(normalizedData.departmentsById).length;
  const programs = Object.keys(normalizedData.programsById).length;
  const instructors = Object.keys(normalizedData.instructorsById).length;

  const instructorValues = Object.values(normalizedData.instructorsById);
  let missingOfficeHours = 0;

  for (let i = 0; i < instructorValues.length; i++) {
    if (instructorValues[i].officeHours == null) {
      missingOfficeHours++;
    }
  }

  const programValues = Object.values(normalizedData.programsById);
  let programsWithoutRooms = 0;

  for (let i = 0; i < programValues.length; i++) {
    if (programValues[i].room === null) {
      programsWithoutRooms++;
    }
  }

  return `
Campus Directory Summary
------------------------
Departments: ${departments}
Programs: ${programs}
Instructors: ${instructors}
Missing Office Hours: ${missingOfficeHours}
Programs Without Rooms: ${programsWithoutRooms}
`;
}

console.log(renderDirectorySummary(normalizedData));

// Campus Directory Summary
// ------------------------
// Departments: 2
// Programs: 6
// Instructors: 7
// Missing Office Hours: 2
// Programs Without Rooms: 1
