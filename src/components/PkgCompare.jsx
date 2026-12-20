export function PkgCompare({ t: text }) {
  const tiers = [
    ["bronze", "Bronze", "€1,000", 8],
    ["silver", "Silver", "€2,500", 6],
    ["gold", "Gold", "€5,000", 3],
  ];
  const tableLabel = text.cmp_tbl;
  const rows = [
    [text.perk_ack, 1, 1, 1],
    [text.perk_post, 1, 1, 1],
    [text.perk_logo, 1, 1, 1],
    [text.perk_table, 1, tableLabel + " + 5\xA0m²", tableLabel + " + 7\xA0m²"],
    [text.perk_recap, 1, 1, 1],
    [text.cmp_int1, 0, 1, 1],
    [text.cmp_int2, 0, 1, 1],
    [text.cmp_tickets, "2", "4", "8"],
    [text.cmp_dinner, 0, text.cmp_seats, text.cmp_seats],
    [text.perk_screen, 0, 0, 1],
    [text.perk_spot, 0, 0, 1],
    [text.perk_award, 0, 0, 1],
  ];
  const renderCell = (value) =>
    value === 1 ? (
      <svg className="pkg-cmp-yes" viewBox="0 0 24 24" role="img" aria-label={text.cmp_yes}>
        <circle cx={12} cy={12} r={11} fill="currentColor" />
        <path
          d="M7.2 12.4l3.2 3.2 6.4-6.8"
          fill="none"
          stroke="#fff"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ) : value === 0 ? (
      <span className="pkg-cmp-no" role="img" aria-label={text.cmp_no} />
    ) : (
      value
    );
  return (
    <details className="pkg-cmp">
      <summary>
        <span className="pkg-cmp-title">{text.cmp_open}</span>
        <span className="pkg-cmp-chev" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path
              d="M6 9l6 6 6-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </summary>
      <div className="pkg-cmp-body">
        <table>
          <thead>
            <tr>
              <td>
                <b>{text.cmp_head}</b>
                <span>{text.cmp_sub}</span>
              </td>
              {tiers.map((item) => (
                <th key={item[0]} scope="col" className={"c-" + item[0]}>
                  <span className="n">{item[1]}</span>
                  <span className="p">{item[2]}</span>
                  <span className="a">{item[3] + " " + text.cmp_avail}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr key={item[0]}>
                <th scope="row">{item[0]}</th>
                {tiers.map((item2, index) => (
                  <td key={item2[0]} className={"c-" + item2[0]}>
                    {renderCell(item[index + 1])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="pkg-cmp-note">
          <b>{text.cmp_n1 + ": "}</b>
          {text.cmp_n1b} <b>{text.cmp_n2 + ": "}</b>
          {text.cmp_n2b}
        </p>
      </div>
    </details>
  );
}
