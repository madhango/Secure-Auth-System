import React, { useEffect } from "react";
import axios from "axios";

function Admin() {
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const token = localStorage.getItem("token");

        await axios.get("http://localhost:5000/api/admin", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      } catch (err) {
        alert("Access Denied");
        window.location.href = "/dashboard";
      }
    };

    checkAdmin();
  }, []);

  return (
    <div>
      <h2>Admin Panel</h2>
      <p>Welcome Admin</p>
    </div>
  );
}

export default Admin;