
import React, {
  useEffect,
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import "./Home.css";

function Home() {

  const navigate =
    useNavigate();

  const images = [
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
    "https://images.unsplash.com/photo-1556740749-887f6717d7e4",
    "https://images.unsplash.com/photo-1520607162513-77705c0f0d4"
  ];

  const [
    currentImage,
    setCurrentImage
  ] = useState(0);

  useEffect(() => {

    const interval =
      setInterval(() => {

        setCurrentImage(
          (prev) =>
            (prev + 1) %
            images.length
        );

      }, 3000);

    return () =>
      clearInterval(
        interval
      );

  }, []);

  return (
    <div className=
      "home-container"
    >

      <div className=
        "home-card"
      >

        <div className=
          "home-left"
        >

          <h1 className=
            "project-title"
          >
            Expense
            Management
            System
          </h1>

          <p className=
            "project-subtitle"
          >
            Smart Expense
            Tracking &
            Approval
            Platform
          </p>

          <div className=
            "home-buttons"
          >

            <button
              className=
              "login-btn-home"
              onClick={() =>
                navigate(
                  "/login"
                )
              }
            >
              Login
            </button>

            <button
              className=
              "register-btn-home"
              onClick={() =>
                navigate(
                  "/register"
                )
              }
            >
              Register
            </button>

          </div>
        </div>

        <div className=
          "home-right"
        >

          <img
            src={
              images[
                currentImage
              ]
            }
            alt=
            "Finance"
            className=
            "slider-image"
          />

        </div>

      </div>

    </div>
  );
}

export default Home;

