import { useState } from "react";
import { BusTable } from "../components/BusTable";
import { useBuses } from "../hooks/useBuses";
import type { Bus } from "../interfaces/buses-response.interface";
import { getBusById } from "../api/busApi";
import { BusDetailModal } from "../components/BusDetailModal";
import { FullScreenLoading } from "../custom/FullScreenLoading";
import { Pagination } from "../custom/Pagination";

export const BusListPage = () => {
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const { buses, loading, error, page, setPage } = useBuses();

  const handleViewDetail = async (id: number) => {
    try {
      setLoadingDetail(true);
      setIsModalOpen(true);

      const data = await getBusById(id);
      setSelectedBus(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleClose = () => {
    setIsModalOpen(false);

    setTimeout(() => {
      setSelectedBus(null);
    }, 200); 
  };

  if (loading) return <FullScreenLoading />;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <main className="p-6 min-h-screen bg-gray-100">
      <header className="bg-white shadow-md p-4 rounded-xl flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Lista de Buses</h1>
      </header>

      <div className="grid grid-cols-1 gap-4">
        <section className="bg-white rounded-xl shadow p-6 w-full overflow-x-auto animate-fadeIn">
          <BusTable buses={buses.content} onViewDetail={handleViewDetail} />
        </section>
        <Pagination
          totalItems={buses?.totalElements ?? 0}
          itemsPerPage={buses.size ?? 5}
          currentPage={page}
          onChangePage={(newPage) => setPage(newPage)}
        ></Pagination>
      </div>

      <BusDetailModal
        isOpen={isModalOpen}
        onClose={handleClose}
        bus={selectedBus}
        loading={loadingDetail}
      />
    </main>
  );
};
