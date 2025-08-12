import { useState, useEffect } from "react";
import "./Popup.scss";

interface PopupProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

function Popup({ isOpen, onClose, title, children }: PopupProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
    } else {
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 300); // Match this with your CSS transition time

      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!isOpen && !isAnimating) return null;

  return (
    <div
      className={`popup-overlay ${isOpen ? "open" : "closing"}`}
      onClick={onClose}
    >
      <div
        className={`popup-container ${isOpen ? "open" : "closing"}`}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: "goldenrod",
          border: "4px double #b8860b",
          borderRadius: "8px",
          boxShadow: "0 2px 16px rgba(0,0,0,0.2)",
          color: "black", // Set text color to black
        }}
      >
        <div className="popup-header" style={{ position: "relative" }}>
          <h3>{title}</h3>
          <button
            className="close-button"
            onClick={onClose}
            style={{
              position: "absolute",
              top: "-4px",
              right: "8px",
              background: "red",
              color: "black",
              border: "none",
              width: "32px",
              height: "32px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "22px",
              lineHeight: "32px",
              textAlign: "center",
              boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
              paddingTop: "0 30px 15px 22px",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-4px",
                right: "18px",
              }}
            >
              X
            </div>
          </button>
        </div>
        <div className="popup-content">{children}</div>
      </div>
    </div>
  );
}

export default Popup;
