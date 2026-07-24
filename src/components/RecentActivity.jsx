import React from "react";
function RecentActivity({ transactions }) {

  const recent = [...transactions]
    .reverse()
    .slice(0, 5);

  return (
    <div className="glass">

      <h2>🕒 Recent Activity</h2>

      {recent.length === 0 ? (
        <p
          style={{
            marginTop: "15px",
          }}
        >
          No transactions yet.
        </p>
      ) : (
        recent.map((item) => (
          <div
            key={item.id}
            className="transaction"
          >
            <div>

              <h3>{item.category}</h3>

              <p>{item.title}</p>

              <small>{item.date}</small>

            </div>

            <h2
              style={{
                color:
                  item.type === "income"
                    ? "green"
                    : "red",
              }}
            >
              {item.type === "income"
                ? "+"
                : "-"}
              ₹{item.amount}
            </h2>

          </div>
        ))
      )}

    </div>
  );
}

export default RecentActivity;