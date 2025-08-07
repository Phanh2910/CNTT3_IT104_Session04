"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function staffInfo(staff) {
    console.log(`Tên: ${staff.name}, Tuổi: ${staff.age}, Mã nhân viên: ${staff.employeeId}, Phòng ban: ${staff.department}`);
}
const staff = {
    name: "Anh",
    age: 30,
    employeeId: "ESUALUMNUS143",
    department: "Free Lancer"
};
staffInfo(staff);
