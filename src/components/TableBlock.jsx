import { memo } from "react";

const TableBlock = memo(({ headers, rows }) => {
  return (
    <div className="my-5 overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gray-50 dark:bg-gray-800">
            {headers.map((h, i) => (
              <th
                key={i}
                className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider border-b border-gray-200 dark:border-gray-700 whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700/60">
          {rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className="bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors duration-100"
            >
              {row.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className={`px-4 py-3 text-gray-700 dark:text-gray-300 ${
                    cellIdx === 0
                      ? "font-mono text-xs font-semibold text-brand-600 dark:text-brand-400 whitespace-nowrap"
                      : "text-sm"
                  }`}
                >
                  {renderCellContent(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});

function renderCellContent(cell) {
  if (!cell) return null;
  // Parse inline code wrapped in backticks
  const parts = cell.split(/(`[^`]+`)/g);
  if (parts.length === 1) return cell;
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="bg-brand-50 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400 px-1.5 py-0.5 rounded text-xs font-mono font-medium"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

TableBlock.displayName = "TableBlock";
export default TableBlock;
