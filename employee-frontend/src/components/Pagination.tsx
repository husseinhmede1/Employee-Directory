'use client';

import '../styles/Pagination.css';

type Props = {
  page: number;
  totalPages: number;
  totalNumber: number;
  limit: number;
  limitOptions?: number[];
  onPageChange: (page: number) => void;
  onLimitChange?: (limit: number) => void;
};

export default function Pagination({
  page,
  totalPages,
  totalNumber,
  limit,
  limitOptions = [5, 10, 20],
  onPageChange,
  onLimitChange,
}: Props) {
  return (
    <div className="pagination-container">
      <div className="pagination-left">
        Total: {totalNumber}
      </div>

      <div className="pagination-center">
        Page {page} of {totalPages}
      </div>

      <div className="pagination-right">
        <button
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className="pagination-button"
        >
          Previous
        </button>

        <button
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className="pagination-button"
        >
          Next
        </button>

        {onLimitChange && (
          <select
            className="pagination-limit"
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
          >
            {limitOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt} per page
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}