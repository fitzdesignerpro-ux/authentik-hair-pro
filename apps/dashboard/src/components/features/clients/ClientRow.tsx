
import { Building, Phone, MapPin } from "lucide-react";
import TableRow from "../../ui/TableRow";
import { Client } from "@cabukaka/types";

interface ClientRowProps {
  client: Client;
  onAction: (client: Client) => void;
  onSelect?: (client: Client, isSelected: boolean) => void;
  isSelected?: boolean;
  selectable?: boolean;
}

export default function ClientRow({ 
  client, 
  onAction, 
  onSelect,
  isSelected = false,
  selectable = false
}: ClientRowProps) {
  return (
    <TableRow
      item={client}
      onAction={onAction}
      onSelect={onSelect}
      isSelected={isSelected}
      selectable={selectable}
      actionable={true}
    >
      {/* Colonne Client - toujours visible */}
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Building size={16} className="text-primary" />
          </div>
          <div>
            <span className="font-medium text-gray-800 block">
              {client.name}
            </span>
            {client.phone && (
              <span className="text-xs text-gray-500">{client.phone}</span>
            )}
          </div>
        </div>
      </td>
   
      {/* Colonne Téléphone - cachée sur mobile */}
      <td className="hidden sm:table-cell py-3 px-4">
        <div className="flex items-center gap-2">
          <Phone size={14} className="text-gray-400" />
          <span className="text-gray-600">{client.phone || '-'}</span>
        </div>
      </td>

      {/* Colonne Adresse - cachée sur mobile */}
      <td className="hidden sm:table-cell py-3 px-4">
        {client.location.address && (
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-gray-400" />
            <span className="text-gray-600 text-sm">{client.location.address}</span>
          </div>
        )}
      </td>
    </TableRow>
  );
}