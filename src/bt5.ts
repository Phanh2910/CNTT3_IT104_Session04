type person = {
  name: string;
  age: number;
};
type employee = {
  employeeId: string;
  department: string;
};
type staffMember = person & employee;
function staffInfo(staff: staffMember): void {
    console.log(`Tên: ${staff.name}, Tuổi: ${staff.age}, Mã nhân viên: ${staff.employeeId}, Phòng ban: ${staff.department}`);
}
const staff: staffMember = {
    name: "Anh",
    age: 30,
    employeeId: "ESUALUMNUS143",
    department: "Free Lancer"
};
staffInfo(staff);
