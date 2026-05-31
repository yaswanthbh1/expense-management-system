
import React, {
  useState
} from "react";

import axios from "axios";

import {
  useNavigate,
  Link
} from "react-router-dom";

import "./Register.css";

function Register() {

  const [name,
    setName] =
    useState("");

  const [email,
    setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const navigate =
    useNavigate();

  const registerUser =
    () => {

      axios
        .post(
          "http://localhost:8080/user/register",
          {
            name,
            email,
            password
          }
        )
        .then(() => {

          alert(
            "Registered Successfully"
          );

          navigate(
            "/"
          );

        })
        .catch(
          (error) =>
            console.log(
              error
            )
        );
    };

  return (
    <div className=
      "register-container"
    >

      <div className=
        "register-card"
      >

        <h1 className=
          "register-title"
        >
          Register
        </h1>

        <input
          className=
          "register-input"
          type="text"
          placeholder=
          "Full Name"
          onChange={(
            e
          ) =>
            setName(
              e.target
                .value
            )
          }
        />

        <input
          className=
          "register-input"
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
          "register-input"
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
          "register-btn"
          onClick={
            registerUser
          }
        >
          Register
        </button>

        <p className=
          "login-text"
        >
          Already have an
          account?{" "}

          <Link
            className=
            "login-link"
            to="/"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;

