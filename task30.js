// Student Information
const studentName = "ruskan";
const studentAge = 22;
const courseName = "Full Stack Development";

// Course Payment
const courseFee = 50000;
const discountPercentage = 10;

// Registration Status
let registrationStatus = "Pending";

// Update Registration Status
registrationStatus = "Approved";

// Calculate Discount
const discountAmount = courseFee * discountPercentage / 100;

// Calculate Final Fee
const finalCourseFee = courseFee - discountAmount;

// Display Student Information
console.log("===== STUDENT DETAILS =====");

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Course Name:", courseName);

// Display Payment Information
console.log("===== PAYMENT DETAILS =====");

console.log("Course Fee:", courseFee);
console.log("Discount Percentage:", discountPercentage + "%");
console.log("Discount Amount:", discountAmount);
console.log("Final Course Fee:", finalCourseFee);

// Display Registration Status
console.log("===== REGISTRATION DETAILS =====");

console.log("Registration Status:", registrationStatus);