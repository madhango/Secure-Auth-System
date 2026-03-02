import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setData(res.data);
      } catch (err) {
        alert("Unauthorized");
        window.location.href = "/";
      }
    };

    fetchData();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div>
      <h2>Dashboard</h2>
      {data && (
        <>
          <p>{data.message}</p>
          <p>Role: {data.user.role}</p>
          {data.user.role === "admin" && (
            <button onClick={() => (window.location.href = "/admin")}>
              Go to Admin
            </button>
          )}
        </>
      )}
      <br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Dashboard;