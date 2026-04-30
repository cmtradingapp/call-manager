import ClientRequestsTable from './components/ClientRequestsTable'
import { clients } from './data/clients'

export default function App() {
  return (
    <div>
      <ClientRequestsTable clients={clients} />
    </div>
  )
}
