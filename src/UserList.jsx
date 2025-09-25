import { useState, useEffect } from "react";
import './UserList.css';
import axios from "axios";

function UserList() {
  //create a state to hold users
  const [listOfUser, setListOfUser] = useState([]);

  //useEffect runs code after the component shows on screen
  useEffect(() => {
    //fetch data from the API
    axios.get("https://dummyjson.com/users")
      .then(response => {
        // response.data is the array of users
        setListOfUser(response.data);
      })
      .catch(error => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return (
    <div className="container">
      <h2>List of Users</h2>
      <ul>
        {listOfUser.users?.map(user => (
          <li key={user.id}>
            {user.firstName} {user.lastName} – {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
