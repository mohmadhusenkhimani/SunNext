import React from 'react';

function Table({
  columns = [],
  data = [],
  striped = true,
  bordered = true,
  hover = true
}) {
  return (
    <div className="table-responsive">
      <table
        className={`table
          ${striped ? 'table-striped' : ''}
          ${bordered ? 'table-bordered' : ''}
          ${hover ? 'table-hover' : ''}
        `}
      >
        <thead className="table-dark">
          <tr>
            {columns.map((column, index) => (
              <th key={index}>{column.label}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {columns.map((column, colIndex) => (
                  <td key={colIndex}>
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="text-center">
                No Data Available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
