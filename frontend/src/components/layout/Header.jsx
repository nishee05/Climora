import { useState, useEffect } from "react";
import "./Header.css";
import "../../styles/searchBar.css";

export default function Header({ onSearchCity, error }) {
  const [input, setInput] = useState("");
  const [showError, setShowError] = useState(false);

  // Show error message temporarily
  useEffect(() => {
    if (error) {
      setShowError(true);
      const timer = setTimeout(() => {
        setShowError(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleChange = (e) => {
    setInput(e.target.value);
    setShowError(false);
  };

  const submit = (e) => {
    if (e.key === "Enter") {
      if (!input.trim()) return;
      onSearchCity?.(input.trim());
      setInput("");
    }
  };

  return (
    <header className="app-header">
      {/* Logo Section */}
      <div className="title-section">
        <svg
          className="weather-icon"
          viewBox="0 0 64 64"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="32" cy="32" r="20" fill="var(--icon-color)" />
          <line x1="32" y1="2" x2="32" y2="12" stroke="var(--icon-color)" strokeWidth="4" />
          <line x1="32" y1="52" x2="32" y2="62" stroke="var(--icon-color)" strokeWidth="4" />
          <line x1="2" y1="32" x2="12" y2="32" stroke="var(--icon-color)" strokeWidth="4" />
          <line x1="52" y1="32" x2="62" y2="32" stroke="var(--icon-color)" strokeWidth="4" />
        </svg>
        <h1 className="app-title">Climora</h1>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <div
          className="spotlight-bar"
          style={{
            border: showError
              ? "1px solid #ff4d4f"
              : "1px solid var(--border-color)",
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              minWidth: "20px",
              color: "var(--text-secondary)",
            }}
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.5" y2="16.5" />
          </svg>

          <input
            type="text"
            value={input}
            onChange={handleChange}
            onKeyDown={submit}
            placeholder="Search any city or enter zip code.."
            className="header-search-input"
          />
        </div>

        {showError && (
          <div className="search-error">
            City not found. Please try again.
          </div>
        )}
      </div>
    </header>
  );
}