import './ClientRequestsTable.css'

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}

function WarningIcon() {
  return (
    <span className="warning-icon" title="Non-standard ID format">
      &#9651;
    </span>
  )
}

export default function ClientRequestsTable({ clients }) {
  return (
    <div className="table-wrapper">
      <table className="client-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Account No</th>
            <th>Name</th>
            <th>National ID</th>
            <th>Total Deposit (USD)</th>
            <th>FTD (USD)</th>
            <th>Total Withdrawal (USD)</th>
            <th>Balance (USD)</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              <td>{client.id}</td>
              <td>{client.accountNo}</td>
              <td>{client.name}</td>
              <td className="national-id-cell">
                <span>{client.nationalId}</span>
                {client.nationalIdWarning && <WarningIcon />}
              </td>
              <td className="amount bold">{formatCurrency(client.totalDeposit)}</td>
              <td className="amount">{formatCurrency(client.ftd)}</td>
              <td className="amount">{formatCurrency(client.totalWithdrawal)}</td>
              <td className="amount">{formatCurrency(client.balance)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
