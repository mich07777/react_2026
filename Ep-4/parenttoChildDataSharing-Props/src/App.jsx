import UserDetails from "./UserDetails"
import EmployeeSalaryDeatails from "./EmployeeSalaryDeatails"
import StudentsDetails from "./StudentsDetails"


function App() {

  const UserData = {
    name: "Michael",
    phoneNumber: 98745632145,
    email: "Michael@gmail.com",
    age: 26
  }

  const EmployeeSalaryDetails = {
    Manager: 120000,
    TeamLeader: 25665,
    Senior_SoftwareDeveloper: 68532,
    Juinor_SofwareDeveloper: 30685
  }

  return (
    <>
      <h2>First Way Data Sharing Using Props</h2>
      <UserDetails Name={UserData.name} PhoneNumber={UserData.phoneNumber} Email={UserData.email} Age={UserData.age} />
      <br></br>
      <h2>Second Way Data Sharing Using DeStrcutring</h2>
      <EmployeeSalaryDeatails {...EmployeeSalaryDetails} />
      <br></br>
      <h2>Example</h2>
      <StudentsDetails />
    </>
  )
}

export default App
