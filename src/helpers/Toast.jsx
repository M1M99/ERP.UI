export const Toast = ({ message, type = "info", onClose }) => {
  if (!message) return null;

  const bgColor = {
    success: "green",
    error: "red",
    info: "blue",
  }[type];

  return (
    <div
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        padding: "10px 20px",
        backgroundColor: bgColor,
        color: "white",
        borderRadius: 5,
        boxShadow: "0 0 5px rgba(0,0,0,0.3)",
        cursor: "pointer",
      }}
      onClick={onClose}
    >
      {message}
    </div>
  );
};
