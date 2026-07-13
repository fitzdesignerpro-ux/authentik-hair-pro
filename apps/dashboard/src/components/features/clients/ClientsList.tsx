import { Client } from "@cabukaka/types";
import TableList, { SelectAction } from "../../ui/TableList";
import ClientRow from "./ClientRow";

interface ClientsListProps {
  clients: Client[];
  onAction: (client: Client) => void;
  onSelectClients?: (selectedClients: Client[]) => void;
  selectable?: boolean;
  selectActions?: SelectAction[];
}

export default function ClientsList({
  clients,
  onAction,
  onSelectClients,
  selectable = false,
  selectActions
}: ClientsListProps) {
  const columns = [
    { header: "Client", className: "w-2/5" },
    { header: "Téléphone", className: "hidden sm:table-cell w-1/5" },
    { header: "Adresse", className: "hidden sm:table-cell w-1/5" },
  ];

  return (
    <TableList
      items={clients}
      columns={columns}
      getId={(client) => client.id}
      onAction={onAction}
      onSelectItems={onSelectClients}
      selectable={selectable}
      emptyMessage="Aucun client trouvé"
      actionColumn={true}
      selectActions={selectActions}
      renderRow={(client, isSelected, onSelect) => (
        <ClientRow
          key={client.id}
          client={client}
          onAction={onAction}
          onSelect={onSelect}
          isSelected={isSelected}
          selectable={selectable}
        />
      )}
    />
  );
}