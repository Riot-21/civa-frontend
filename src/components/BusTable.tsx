import type { Bus } from "../interfaces/buses-response.interface";

interface Props {
  buses: Bus[];
  onViewDetail: (id: number) => void;
}

export const BusTable = ({ buses, onViewDetail }: Props) => {
  return (
    <table className="min-w-150 border border-gray-200 rounded-lg overflow-hidden">
      <thead className="bg-gray-100 text-gray-700 text-sm">
        <tr>
          <th className="px-4 py-2 text-left">ID</th>
          <th className="px-4 py-2 text-left">Placa</th>
          <th className="px-4 py-2 text-left">Número</th>
          <th className="px-4 py-2 text-left">Marca</th>
          <th className="px-4 py-2 text-center">Acciones</th>
        </tr>
      </thead>

      <tbody>
        {buses.map((bus) => (
          <tr
            key={bus.id}
            className="border-t hover:bg-gray-50 transition"
          >
            <td className="px-4 py-2">{bus.id}</td>
            <td className="px-4 py-2">{bus.placa}</td>
            <td className="px-4 py-2">{bus.numeroBus}</td>
            <td className="px-4 py-2">{bus.marcaNombre}</td>
            <td className="px-4 py-2 text-center">
              <button
                onClick={() => onViewDetail(bus.id)}
                className="cursor-pointer px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
              >
                Ver detalle
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
