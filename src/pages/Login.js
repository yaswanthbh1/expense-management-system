
import React, {
  useState
} from "react";

import axios from "axios";

import {
  useNavigate,
  Link
} from "react-router-dom";

import "./Login.css";

function Login() {

  const [email,
    setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const navigate =
    useNavigate();

  const loginUser =
    () => {

      axios
        .post(
          "http://localhost:8080/user/login",
          {
            email,
            password
          }
        )
        .then(
          (response) => {

            // Admin login
            if (
              email ===
                "admin@gmail.com"
              &&
              password ===
                "admin123"
            ) {

              localStorage
                .setItem(
                  "isAdmin",
                  "true"
                );

              navigate(
                "/admin"
              );

              return;
            }

            // Normal user login
            if (
              response.data ===
              "Login Successful"
            ) {

              localStorage
                .setItem(
                  "isLoggedIn",
                  "true"
                );

              localStorage
                .setItem(
                  "userEmail",
                  email
                );

              navigate(
                "/dashboard",
                {
                  replace:
                    true
                }
              );

            } else {

              alert(
                "Invalid Email or Password"
              );
            }
          }
        )
        .catch(
          (error) =>
            console.log(
              error
            )
        );
    };

  return (
    <div className=
      "login-container"
    >

      <div className=
        "login-card"
      >

        <h1 className=
          "login-title"
        >
          Login
        </h1>

        <input
          className=
          "login-input"
          type="email"
          placeholder=
          "Email"
          onChange={(
            e
          ) =>
            setEmail(
              e.target
                .value
            )
          }
        />

        <input
          className=
          "login-input"
          type="password"
          placeholder=
          "Password"
          onChange={(
            e
          ) =>
            setPassword(
              e.target
                .value
            )
          }
        />

        <button
          className=
          "login-btn"
          onClick={
            loginUser
          }
        >
          Login
        </button>

        <p className=
          "register-text"
        >
          Don’t have an
          account?{" "}

          <Link
            className=
            "register-link"
            to=
            "/register"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;

