import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../ThemeProvider";

function Navbar({ savedCount }) {

  const { theme, toggleTheme } =
    useContext(ThemeContext);

  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "20px",
          padding: "10px",
          justifyContent: "space-between",

          backgroundColor:
            theme === "light"
              ? "lightgrey"
              : "black",

          borderBottom: "1px solid grey",
        }}
      >

        <Link
          to="/"
          style={{
            textDecoration: "none",
            color:
              theme === "light"
                ? "black"
                : "white",
          }}
        >
          Home
        </Link>

        <Link
          to="/about"
          style={{
            textDecoration: "none",
            color:
              theme === "light"
                ? "black"
                : "white",
          }}
        >
          About
        </Link>

        <Link
          to="/contact"
          style={{
            textDecoration: "none",
            color:
              theme === "light"
                ? "black"
                : "white",
          }}
        >
          Contact
        </Link>

        <Link
          to="/courses"
          style={{
            textDecoration: "none",
            color:
              theme === "light"
                ? "black"
                : "white",
          }}
        >
          Courses
        </Link>

        <Link
          to="/saved"
          style={{
            textDecoration: "none",
            color:
              theme === "light"
                ? "black"
                : "white",
          }}
        >
          Saved ({savedCount})
        </Link>

        <button onClick={toggleTheme}>

          {theme === "light"
            ? "Dark Mode"
            : "Light Mode"}

        </button>

      </div>
    </>
  );
}

export default Navbar;