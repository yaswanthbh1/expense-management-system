
import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import {
  useNavigate
} from "react-router-dom";

import { saveAs }
from "file-saver";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

import "./Reports.css";

function Reports() {

  const [expenses,
    setExpenses] =
    useState([]);

  const navigate =
    useNavigate();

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

  const logout =
    () => {

      localStorage.removeItem(
        "isLoggedIn"
      );

      navigate(
        "/",
        {
          replace:
            true
        }
      );
    };

  // Export CSV
  const exportToCSV =
    () => {

      const headers =
        "ID,Title,Amount,Category,Date\n";

      const rows =
        expenses
          .map(
            (e) =>
              `${e.id},
${e.title},
${e.amount},
${e.category},
${e.date}`
          )
          .join(
            "\n"
          );

      const csvContent =
        headers +
        rows;

      const blob =
        new Blob(
          [csvContent],
          {
            type:
              "text/csv;charset=utf-8;"
          }
        );

      saveAs(
        blob,
        "expense-report.csv"
      );
    };

  // Totals
  const totalExpense =
    expenses.reduce(
      (
        sum,
        expense
      ) =>
        sum +
        Number(
          expense.amount
        ),
      0
    );

  const foodTotal =
    expenses
      .filter(
        (e) =>
          e.category ===
          "Food"
      )
      .reduce(
        (
          sum,
          e
        ) =>
          sum +
          Number(
            e.amount
          ),
        0
      );

  const travelTotal =
    expenses
      .filter(
        (e) =>
          e.category ===
          "Travel"
      )
      .reduce(
        (
          sum,
          e
        ) =>
          sum +
          Number(
            e.amount
          ),
        0
      );

  const shoppingTotal =
    expenses
      .filter(
        (e) =>
          e.category ===
          "Shopping"
      )
      .reduce(
        (
          sum,
          e
        ) =>
          sum +
          Number(
            e.amount
          ),
        0
      );

  const billsTotal =
    expenses
      .filter(
        (e) =>
          e.category ===
          "Bills"
      )
      .reduce(
        (
          sum,
          e
        ) =>
          sum +
          Number(
            e.amount
          ),
        0
      );

  const chartData = [
    {
      category:
        "Food",
      amount:
        foodTotal
    },
    {
      category:
        "Travel",
      amount:
        travelTotal
    },
    {
      category:
        "Shopping",
      amount:
        shoppingTotal
    },
    {
      category:
        "Bills",
      amount:
        billsTotal
    }
  ];

  return (
    <div className=
      "reports-container"
    >

      <div className=
        "reports-card"
      >

        <h1 className=
          "reports-title"
        >
          Expense Reports
        </h1>

        {/* Navbar */}
        <div className=
          "reports-navbar"
        >

          <button
            className=
            "report-btn"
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
            "report-btn logout-report"
            onClick={
              logout
            }
          >
            Logout
          </button>

          <button
            className=
            "report-btn"
            onClick={
              exportToCSV
            }
          >
            Export CSV
          </button>

        </div>

        {/* Summary */}
        <div className=
          "summary-grid"
        >

          {[
            [
              "Total",
              totalExpense
            ],
            [
              "Food",
              foodTotal
            ],
            [
              "Travel",
              travelTotal
            ],
            [
              "Shopping",
              shoppingTotal
            ],
            [
              "Bills",
              billsTotal
            ]
          ].map(
            ([
              title,
              value
            ]) => (

              <div
                key={
                  title
                }
                className=
                "summary-card"
              >

                <h3
                  className=
                  "summary-title"
                >
                  {title}
                </h3>

                <p
                  className=
                  "summary-amount"
                >
                  ₹
                  {value}
                </p>

              </div>
            )
          )}

        </div>

        {/* Chart */}
        <div className=
          "chart-card"
        >

          <h2 className=
            "chart-title"
          >
            Expense Analytics
          </h2>

          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <BarChart
              data={
                chartData
              }
            >

              <CartesianGrid
                strokeDasharray=
                "3 3"
              />

              <XAxis
                dataKey=
                "category"
              />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey=
                "amount"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default Reports;

