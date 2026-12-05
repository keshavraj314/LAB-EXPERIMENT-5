// 1. Store student enrollment records in an array
var enrollments = [
  { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
  { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },
  { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
  { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },
  { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Enrolled" }
];

function showDetails() {
  // Read what the user picked from the dropdowns
  var selectedDept = document.getElementById("deptDropdown").value;
  var selectedCourse = document.getElementById("courseDropdown").value;

  // filter(): keep only students from the selected department
  var deptStudents = enrollments.filter(function(item) {
    return item.department === selectedDept;
  });

  // map(): get only the names of those department students
  var deptNames = deptStudents.map(function(item) {
    return item.studentName;
  });

  // filter() + map(): get names of students in the selected course (inside that department)
  var courseNames = deptStudents
    .filter(function(item) {
      return item.courseName === selectedCourse;
    })
    .map(function(item) {
      return item.studentName;
    });

  // reduce(): count how many students have status "Enrolled" in that course
  var enrolledCount = deptStudents.reduce(function(total, item) {
    if (item.courseName === selectedCourse && item.status === "Enrolled") {
      total = total + 1;
    }
    return total;
  }, 0);

  // Build text to show on the web page
  var outputText = "";
  outputText = outputText + "<p>Selected Department: " + selectedDept + "</p>";
  outputText = outputText + "<p>Students: " + deptNames.join(", ") + "</p>";
  outputText = outputText + "<p>" + selectedCourse + " Students: " + courseNames.join(", ") + "</p>";
  outputText = outputText + "<p>Total Enrolled in " + selectedCourse + ": " + enrolledCount + "</p>";

  // Show each student's full details in a simple list
  outputText = outputText + "<ul>";
  for (var i = 0; i < deptStudents.length; i++) {
    var st = deptStudents[i];
    outputText = outputText + "<li>" + st.rollNumber + " - " + st.studentName + " - " + st.courseName + " - " + st.status + "</li>";
  }
  outputText = outputText + "</ul>";

  // Put the result inside the <div id="output"> on the page
  document.getElementById("output").innerHTML = outputText;
}

// Run once when the page opens
showDetails();