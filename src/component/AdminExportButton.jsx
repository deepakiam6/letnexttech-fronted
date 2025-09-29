import React from "react";

const AdminExportButtons = () => {
  const handleDownload = async (endpoint, filename) => {
    try {
      const response = await fetch(`http://localhost:5000/api/export/${endpoint}`, {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("❌ Download failed:", err);
    }
  };

  return (
    <div style={{ display: "flex", gap: "15px" }}>
      <button
        onClick={() => handleDownload("applications", "applications.xlsx")}
        style={{
          background: "#4CAF50",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        📥 Download Applications
      </button>

      <button
        onClick={() => handleDownload("messages", "messages.xlsx")}
        style={{
          background: "#2196F3",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        📥 Download Messages
      </button>

      {/* ✅ New Scholarship Download Button */}
      <button
        onClick={() => handleDownload("scholarship", "scholarship.xlsx")}
        style={{
          background: "#FF9800",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        📥 Download Scholarships
      </button>
    </div>
  );
};

export default AdminExportButtons;
