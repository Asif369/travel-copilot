export default function KeyValueTable({ rows }) {
  return (
    <table className="quotation-table">
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <td className="label">
              {row.label}
            </td>

            <td className="value">
              {row.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}