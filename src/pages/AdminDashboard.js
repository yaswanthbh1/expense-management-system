
import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import {
  useNavigate
} from "react-router-dom";

import "./AdminDashboard.css";

function AdminDashboard() {

  const navigate =
    useNavigate();

  const [users,
    setUsers] =
    useState([]);

  const [expenses,
    setExpenses] =
    useState([]);

  useEffect(() => {

    const isAdmin =
      localStorage.getItem(
        "isAdmin"
      );

    if (!isAdmin) {
      navigate("/");
      return;
    }

    getUsers();
    getExpenses();

  }, []);

  // Get users
  const getUsers = () => {

    axios
      .get(
        "http://localhost:8080/user/all"
      )
      .then((response) => {
        setUsers(
          response.data
        );
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Get pending expenses
  const getExpenses = () => {

    axios
      .get(
        "http://localhost:8080/expense"
      )
      .then((response) => {

        const pendingExpenses =
          response.data.filter(
            (expense) =>
              expense.status ===
              "PENDING"
          );

        setExpenses(
          pendingExpenses
        );

      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Delete user
  const deleteUser = (
    id
  ) => {

    axios
      .delete(
        `http://localhost:8080/user/${id}`
      )
      .then(() => {

        getUsers();
        getExpenses();

      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Approve / Reject
  const updateStatus = (
    id,
    status
  ) => {

    axios
      .put(
        `http://localhost:8080/expense/status/${id}?status=${status}`
      )
      .then(() => {

        getExpenses();

      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Logout
  const logout = () => {

    localStorage.removeItem(
      "isAdmin"
    );

    navigate("/");
  };

  return (
    <div className=
      "admin-container"
    >

      <div className=
        "admin-card"
      >

        <h1 className=
          "admin-title"
        >
          Admin Dashboard
        </h1>

        <div className=
          "admin-topbar"
        >
          <h3 className=
            "user-count"
          >
            Total Users:
            {" "}
            {users.length}
          </h3>

          <button
            className=
            "logout-btn"
            onClick={
              logout
            }
          >
            Logout
          </button>
        </div>

        {/* Users */}
        <div className=
          "section-card"
        >

          <h2 className=
            "section-title"
          >
            Users
          </h2>

          <table className=
            "admin-table"
          >
            <thead>
              <tr>
                <th>
                  Name
                </th>

                <th>
                  Email
                </th>

                <th>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {users.map(
                (user) => (
                  <tr
                    key={
                      user.id
                    }
                  >

                    <td>
                      {
                        user.name
                      }
                    </td>

                    <td>
                      {
                        user.email
                      }
                    </td>

                    <td>
                      <button
                        className=
                        "delete-btn"
                        onClick={() =>
                          deleteUser(
                            user.id
                          )
                        }
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                )
              )}
            </tbody>
          </table>

        </div>

        {/* Expense Approval */}
        <div className=
          "section-card"
        >

          <h2 className=
            "section-title"
          >
            Expense Approval
          </h2>

          <table className=
            "admin-table"
          >
            <thead>
              <tr>
                <th>
                  Title
                </th>

                <th>
                  User
                </th>

                <th>
                  Amount
                </th>

                <th>
                  Request
                </th>

                <th>
                  Status
                </th>

                <th>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {expenses.map(
                (
                  expense
                ) => (
                  <tr
                    key={
                      expense.id
                    }
                  >

                    <td>
                      {
                        expense.title
                      }
                    </td>

                    <td>
                      {
                        expense.userEmail
                      }
                    </td>

                    <td>
                      ₹
                      {
                        expense.amount
                      }
                    </td>

                    <td>
                      {
                        expense.requestType
                      }
                    </td>

                    <td>
                      <span
                        className={
                          expense.status ===
                          "APPROVED"
                            ? "status-approved"
                            : expense.status ===
                              "REJECTED"
                            ? "status-rejected"
                            : "status-pending"
                        }
                      >
                        {
                          expense.status
                        }
                      </span>
                    </td>

                    <td>

                      <button
                        className=
                        "approve-btn"
                        onClick={() =>
                          updateStatus(
                            expense.id,
                            "APPROVED"
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        className=
                        "reject-btn"
                        onClick={() =>
                          updateStatus(
                            expense.id,
                            "REJECTED"
                          )
                        }
                      >
                        Reject
                      </button>

                    </td>

                  </tr>
                )
              )}
            </tbody>
          </table>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;

