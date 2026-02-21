// import React from "react";
// import "./EmpolyeeSideBar.css";
// import { useNavigate } from "react-router-dom";

// const EmpolyeeSideBar = ({ setActivePage }) => {

//   return (
//     <>
//       <nav className="sidebar">
//         <h1>dashboard</h1>
//         <ul>
//           <li onClick={() => setActivePage("dashboard")}>Dashboard </li>
//           <li onClick={() => setActivePage("profile")}>Profile </li>
//           <li onClick={() => setActivePage("chat")}>Chat</li>
//           <li onClick={() => setActivePage("rating")}>Rating </li>
//           <li onClick={() => setActivePage("job")}>Job Management </li>
//           <li onClick={() => setActivePage("payment")}>Payment</li>
//           <li onClick={() => setActivePage("support")}>Support & Help </li>
//           <li onClick={() => setActivePage("changePassword")}>
//             Change Password
//           </li>
//           <li>
//             <button className="logout-btn">
//               Logout
//             </button>
//           </li>
//         </ul>
//       </nav>
//     </>
//   );
// };

// export { EmpolyeeSideBar };

import React from "react";

const EmpolyeeSideBar = () => {
  return (
    <>
      <nav className="sidebar">
        <h1>dashboard</h1>
        <ul>
          <li onClick={() => setActivePage("dashboard")}>Dashboard </li>
          <li onClick={() => setActivePage("profile")}>Profile </li>
          <li onClick={() => setActivePage("chat")}>Chat</li>
          <li onClick={() => setActivePage("rating")}>Rating </li>
          <li onClick={() => setActivePage("job")}>Job Management </li>
          <li onClick={() => setActivePage("payment")}>Payment</li>
          <li onClick={() => setActivePage("support")}>Support & Help </li>
          <li onClick={() => setActivePage("changePassword")}>
            Change Password
          </li>
          <li>
            <button className="logout-btn">Logout</button>
          </li>
        </ul>
      </nav>
    </>
  );
};

export { EmpolyeeSideBar };
