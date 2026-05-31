
import React, {
  useEffect,
  useState
} from "react";
import axios from "axios";
import {
  useNavigate
} from "react-router-dom";

import "./Dashboard.css";

function Dashboard() {
  const navigate =
    useNavigate();

  const [expenses,
    setExpenses] =
    useState([]);

  const [editId,
    setEditId] =
    useState(null);

  const [title,
    setTitle] =
    useState("");

  const [amount,
    setAmount] =
    useState("");

  const [category,
    setCategory] =
    useState("");

  const [date,
    setDate] =
    useState("");

  const [search,
    setSearch] =
    useState("");

  const [
    filterCategory,
    setFilterCategory
  ] = useState("");

  const [
    filterDate,
    setFilterDate
  ] = useState("");

  useEffect(() => {
    const isLoggedIn =
      localStorage.getItem(
        "isLoggedIn"
      );

    if (!isLoggedIn) {
      navigate("/");
      return;
    }

    getExpenses();
  }, []);

  const getExpenses =
    () => {
      axios
        .get(
          "http://localhost:8080/expense"
        )
        .then(
          (response) => {

            const loggedInUser =
              localStorage.getItem(
                "userEmail"
              );

            const userExpenses =
              response.data.filter(
                (expense) =>
                  expense.userEmail ===
                  loggedInUser
              );

            setExpenses(
              userExpenses
            );
          }
        )
        .catch(
          (error) => {
            console.log(
              error
            );
          }
        );
    };

  const addExpense =
    () => {

      if (
        !title ||
        !amount ||
        !category ||
        !date
      ) {
        alert(
          "Please fill all fields"
        );
        return;
      }

      const expense = {
        title,
        amount,
        category,
        date,
        userEmail:
          localStorage.getItem(
            "userEmail"
          ),
        status:
          "PENDING",

        requestType:
          editId
            ? "UPDATE"
            : "ADD"
      };

      if (editId) {

        axios
          .put(
            `http://localhost:8080/expense/${editId}`,
            expense
          )
          .then(() => {
            getExpenses();
            clearForm();
          })
          .catch(
            (error) =>
              console.log(
                error
              )
          );

      } else {

        axios
          .post(
            "http://localhost:8080/expense",
            expense
          )
          .then(() => {
            getExpenses();
            clearForm();
          })
          .catch(
            (error) =>
              console.log(
                error
              )
          );
      }
    };

  const deleteExpense =
    (expense) => {

      const updatedExpense =
      {
        ...expense,
        status:
          "PENDING",
        requestType:
          "DELETE"
      };

      axios
        .put(
          `http://localhost:8080/expense/${expense.id}`,
          updatedExpense
        )
        .then(() => {
          getExpenses();
        })
        .catch(
          (error) =>
            console.log(
              error
            )
        );
    };

  const editExpense =
    (expense) => {

      setTitle(
        expense.title
      );

      setAmount(
        expense.amount
      );

      setCategory(
        expense.category
      );

      setDate(
        expense.date
      );

      setEditId(
        expense.id
      );
    };

  const clearForm =
    () => {
      setTitle("");
      setAmount("");
      setCategory("");
      setDate("");
      setEditId(null);
    };

  const logout =
    () => {
      localStorage.removeItem(
        "isLoggedIn"
      );

      navigate(
        "/",
        {
          replace: true
        }
      );
    };

  const filteredExpenses =
    expenses.filter(
      (expense) => {

        const matchesSearch =
          expense.title
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||
          expense.category
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesCategory =
          filterCategory ===
            "" ||
          expense.category ===
            filterCategory;

        const matchesDate =
          filterDate ===
            "" ||
          expense.date ===
            filterDate;

        return (
          matchesSearch &&
          matchesCategory &&
          matchesDate
        );
      }
    );

  return (
    <div className=
      "dashboard-container"
    >
      <div className=
        "dashboard-card"
      >
        <h1 className=
          "dashboard-title"
        >
          Expense Dashboard
        </h1>

        <div className=
          "navbar"
        >
          <button
            className=
            "nav-btn"
            onClick={() =>
              navigate(
                "/dashboard"
              )
            }
          >
            Dashboard
          </button>

          <button
            className=
            "nav-btn"
            onClick={() =>
              navigate(
                "/reports"
              )
            }
          >
            Reports
          </button>

          <button
            className=
            "nav-btn"
            onClick={
              logout
            }
          >
            Logout
          </button>
        </div>

        <div className=
          "section-card"
        >
          <div className=
            "form-row"
          >
            <select
              className=
              "form-select"
              value={
                filterCategory
              }
              onChange={(
                e
              ) =>
                setFilterCategory(
                  e.target
                    .value
                )
              }
            >
              <option value="">
                All
              </option>
              <option value=
                "Food"
              >
                Food
              </option>
              <option value=
                "Travel"
              >
                Travel
              </option>
              <option value=
                "Shopping"
              >
                Shopping
              </option>
              <option value=
                "Bills"
              >
                Bills
              </option>
            </select>

            <input
              className=
              "form-input"
              type="date"
              value={
                filterDate
              }
              onChange={(
                e
              ) =>
                setFilterDate(
                  e.target
                    .value
                )
              }
            />

            <input
              className=
              "form-input"
              type="text"
              placeholder=
              "Search..."
              value={
                search
              }
              onChange={(
                e
              ) =>
                setSearch(
                  e.target
                    .value
                )
              }
            />
          </div>
        </div>

        <div className=
          "section-card"
        >
          <div className=
            "form-row"
          >
            <input
              className=
              "form-input"
              type="text"
              placeholder=
              "Title"
              value={title}
              onChange={(
                e
              ) =>
                setTitle(
                  e.target
                    .value
                )
              }
            />

            <input
              className=
              "form-input"
              type="number"
              placeholder=
              "Amount"
              value={amount}
              onChange={(
                e
              ) =>
                setAmount(
                  e.target
                    .value
                )
              }
            />

            <select
              className=
              "form-select"
              value={
                category
              }
              onChange={(
                e
              ) =>
                setCategory(
                  e.target
                    .value
                )
              }
            >
              <option value="">
                Category
              </option>
              <option value=
                "Food"
              >
                Food
              </option>
              <option value=
                "Travel"
              >
                Travel
              </option>
              <option value=
                "Shopping"
              >
                Shopping
              </option>
              <option value=
                "Bills"
              >
                Bills
              </option>
            </select>

            <input
              className=
              "form-input"
              type="date"
              value={date}
              onChange={(
                e
              ) =>
                setDate(
                  e.target
                    .value
                )
              }
            />

            <button
              className=
              "add-btn"
              onClick={
                addExpense
              }
            >
              {editId
                ? "Update"
                : "Add Expense"}
            </button>
          </div>
        </div>

        <table
          className=
          "expense-table"
        >
          <thead>
            <tr>
              <th>
                Title
              </th>
              <th>
                Amount
              </th>
              <th>
                Category
              </th>
              <th>
                Date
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
            {filteredExpenses.map(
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
                    ₹
                    {
                      expense.amount
                    }
                  </td>

                  <td>
                    {
                      expense.category
                    }
                  </td>

                  <td>
                    {
                      expense.date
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
                    {expense.status ===
                    "APPROVED" ? (
                      <>
                        <button
                          className=
                          "edit-btn"
                          onClick={() =>
                            editExpense(
                              expense
                            )
                          }
                        >
                          Edit
                        </button>

                        <button
                          className=
                          "delete-btn"
                          onClick={() =>
                            deleteExpense(
                              expense
                            )
                          }
                        >
                          Delete
                        </button>
                      </>
                    ) : (
                      <span
                        className=
                        "waiting-text"
                      >
                        Waiting for
                        Admin
                      </span>
                    )}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
