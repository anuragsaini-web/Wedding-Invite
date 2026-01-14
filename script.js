fetch("a.csv")
  .then(res => res.text())
  .then(text => {
    const table = document.getElementById("csvTable");
    const rows = text.trim().split("\n");

    rows.forEach((row, rowIndex) => {
      const tr = document.createElement("tr");
      const cols = row.split(",");

      cols.forEach(col => {
        const cell = document.createElement(rowIndex === 0 ? "th" : "td");
        cell.textContent = col.trim();
        tr.appendChild(cell);
      });

      table.appendChild(tr);
    });
  });
