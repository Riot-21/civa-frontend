import { AnimatedModal } from "../custom/AnimateModal";
import type { Bus } from "../interfaces/buses-response.interface";

type BusDetailModalProps = {
  isOpen: boolean;
  onClose: () => void;
  bus: Bus | null;
  loading?: boolean;
};

export const BusDetailModal = ({
  isOpen,
  onClose,
  bus,
  loading = false,
}: BusDetailModalProps) => {
  return (
    <AnimatedModal isOpen={isOpen} onClose={onClose}>
      <h2 className="text-xl font-semibold mb-4">Detalle del Bus</h2>

      {loading || !bus ? (
        <p className="text-gray-500">Cargando detalle...</p>
      ) : (
        <div className="space-y-4">
          {[
            { label: "ID", value: bus.id },
            { label: "Placa", value: bus.placa },
            { label: "Número Bus", value: bus.numeroBus },
            { label: "Características", value: bus.caracteristicas },
            { label: "Marca", value: bus.marcaNombre },
          ].map((item, index) => (
            <div key={index}>
              <label className="font-medium text-gray-700">
                {item.label}
              </label>
              <p className="mt-1 border border-gray-300 rounded-lg px-3 py-2 bg-gray-100">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-end mt-6">
        <button
          onClick={onClose}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Cerrar
        </button>
      </div>
    </AnimatedModal>
  );
};