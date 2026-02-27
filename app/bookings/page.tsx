"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppLayout } from "@/src/components/app-layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppStore } from "@/lib/store";
import { StatusBadge } from "@/src/components/status-badge";
import { Money } from "@/src/components/money";
import { BookingForm } from "@/src/components/booking-form";
import {
  Calendar as CalendarIcon,
  Plus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { format, addDays, startOfWeek } from "date-fns";
import { es } from "date-fns/locale";
import type { Booking } from "@/types";

export default function BookingsPage() {
  const router = useRouter();
  const {
    user,
    bookings,
    selectedVenue,
    fields,
    updateBookingStatus,
    deleteBooking,
    shiftBookings,
  } = useAppStore();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedField, setSelectedField] = useState<string>("");
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedBookingDetail, setSelectedBookingDetail] =
    useState<Booking | null>(null);
  const [shiftMinutes, setShiftMinutes] = useState(0);

  const venueFields = fields.filter((f) => f.venue_id === selectedVenue);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
    if (selectedField === "" && venueFields.length > 0) {
      setSelectedField(venueFields[0].id);
    }
  }, [user, router, selectedField, venueFields]);

  if (!user) return null;

  // Get bookings for day view
  const dayBookings = bookings
    .filter((b) => {
      const bookingDate = b.start_time.split("T")[0];
      const currentDateStr = format(currentDate, "yyyy-MM-dd");
      return (
        bookingDate === currentDateStr &&
        b.venue_id === selectedVenue &&
        (selectedField === "" || b.field_id === selectedField)
      );
    })
    .sort((a, b) => a.start_time.localeCompare(b.start_time));

  // Generate time slots for the day (08:00 - 00:00)
  const timeSlots = Array.from({ length: 16 }, (_, i) => {
    const hour = 8 + i;
    return `${String(hour).padStart(2, "0")}:00`;
  });

  const getBookingsForSlot = (slot: string) => {
    return dayBookings.filter((b) => {
      const [hours, mins] = b.start_time.split("T")[1].split(":").map(Number);
      const bookingHour = `${String(hours).padStart(2, "0")}:00`;
      return bookingHour === slot;
    });
  };

  const handleStatusChange = (
    bookingId: string,
    newStatus: Booking["status"],
  ) => {
    updateBookingStatus(bookingId, newStatus);
  };

  const handleShiftBookings = () => {
    if (selectedField && shiftMinutes !== 0) {
      if (
        confirm(
          `¿Correr todas las reservas ${shiftMinutes > 0 ? "+" : ""}${shiftMinutes} minutos?`,
        )
      ) {
        shiftBookings(selectedField, shiftMinutes);
        setShiftMinutes(0);
      }
    }
  };

  return (
    <AppLayout title="Reservas">
      <div className="p-8">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <Drawer>
              <DrawerTrigger asChild>
                <Button className="bg-red-500 hover:bg-red-600 text-white">
                  <Plus size={18} className="mr-2" />
                  Nueva Reserva
                </Button>
              </DrawerTrigger>
              <DrawerContent className="bg-slate-800 border-slate-700 text-white">
                <div className="mx-auto w-full max-w-md p-6">
                  <h2 className="text-lg font-semibold mb-4">Nueva Reserva</h2>
                  <BookingForm
                    onSubmit={() => {
                      setShowBookingForm(false);
                      setEditingBooking(null);
                    }}
                    onCancel={() => {
                      setShowBookingForm(false);
                      setEditingBooking(null);
                    }}
                  />
                </div>
              </DrawerContent>
            </Drawer>

            {/* Field Selector */}
            <Select value={selectedField} onValueChange={setSelectedField}>
              <SelectTrigger className="w-48 bg-slate-700 border-slate-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700 text-white">
                <SelectItem value="default">Todas las canchas</SelectItem>
                {venueFields.map((field) => (
                  <SelectItem key={field.id} value={field.id}>
                    {field.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date Navigation */}
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(addDays(currentDate, -1))}
              className="bg-slate-700 hover:bg-slate-600 border-slate-600 text-white"
            >
              <ChevronLeft size={18} />
            </Button>
            <div className="flex items-center gap-2 min-w-48 justify-center">
              <CalendarIcon size={18} className="text-slate-400" />
              <span className="font-semibold">
                {format(currentDate, "dd MMMM yyyy", { locale: es })}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(addDays(currentDate, 1))}
              className="bg-slate-700 hover:bg-slate-600 border-slate-600 text-white"
            >
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>

        {/* Shift Bookings */}
        <Card className="bg-slate-800 border-slate-700 p-4 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-300">Correr reservas:</span>
            <input
              type="number"
              value={shiftMinutes}
              onChange={(e) => setShiftMinutes(parseInt(e.target.value) || 0)}
              className="w-24 px-3 py-1 bg-slate-700 border border-slate-600 rounded text-white"
              placeholder="Minutos"
            />
            <span className="text-xs text-slate-400">minutos</span>
            <Button
              onClick={handleShiftBookings}
              disabled={shiftMinutes === 0 || selectedField === ""}
              className="bg-blue-600 hover:bg-blue-700 text-white"
              size="sm"
            >
              Aplicar
            </Button>
          </div>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="day" className="w-full">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="day" className="text-white">
              Vista Día
            </TabsTrigger>
            <TabsTrigger value="week" className="text-white">
              Vista Semana
            </TabsTrigger>
          </TabsList>

          {/* Day View */}
          <TabsContent value="day">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="space-y-2 overflow-y-auto max-h-[700px]">
                {timeSlots.map((slot) => {
                  const slotBookings = getBookingsForSlot(slot);
                  return (
                    <div key={slot} className="flex gap-4">
                      <div className="w-20 text-sm font-semibold text-slate-300 pt-2">
                        {slot}
                      </div>
                      <div className="flex-1 space-y-2">
                        {slotBookings.length > 0 ? (
                          slotBookings.map((booking) => (
                            <div
                              key={booking.id}
                              onClick={() => setSelectedBookingDetail(booking)}
                              className="p-3 bg-slate-700 border-l-4 border-red-500 rounded cursor-pointer hover:bg-slate-600 transition-colors"
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="font-semibold text-white">
                                    {booking.customer_name}
                                  </p>
                                  <p className="text-xs text-slate-400">
                                    {booking.duration} min -{" "}
                                    {booking.field_id === venueFields[0]?.id
                                      ? venueFields[0]?.name
                                      : venueFields.find(
                                          (f) => f.id === booking.field_id,
                                        )?.name}
                                  </p>
                                </div>
                                <div className="text-right">
                                  <p className="font-semibold text-white">
                                    <Money amount={booking.amount} />
                                  </p>
                                  <StatusBadge status={booking.status} />
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="h-12 bg-slate-900 rounded border border-dashed border-slate-600"></div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </TabsContent>

          {/* Week View */}
          <TabsContent value="week">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 px-4 text-slate-300 font-semibold">
                        Cliente
                      </th>
                      <th className="text-left py-3 px-4 text-slate-300 font-semibold">
                        Fecha
                      </th>
                      <th className="text-left py-3 px-4 text-slate-300 font-semibold">
                        Hora
                      </th>
                      <th className="text-left py-3 px-4 text-slate-300 font-semibold">
                        Duración
                      </th>
                      <th className="text-left py-3 px-4 text-slate-300 font-semibold">
                        Monto
                      </th>
                      <th className="text-left py-3 px-4 text-slate-300 font-semibold">
                        Estado
                      </th>
                      <th className="text-left py-3 px-4 text-slate-300 font-semibold">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {dayBookings.map((booking) => (
                      <tr
                        key={booking.id}
                        className="border-b border-slate-700 hover:bg-slate-700 transition-colors"
                      >
                        <td className="py-3 px-4 text-white">
                          {booking.customer_name}
                        </td>
                        <td className="py-3 px-4 text-slate-300">
                          {format(new Date(booking.start_time), "dd/MM/yyyy")}
                        </td>
                        <td className="py-3 px-4 text-slate-300">
                          {booking.start_time.split("T")[1].slice(0, 5)}
                        </td>
                        <td className="py-3 px-4 text-slate-300">
                          {booking.duration} min
                        </td>
                        <td className="py-3 px-4 text-white">
                          <Money amount={booking.amount} />
                        </td>
                        <td className="py-3 px-4">
                          <StatusBadge status={booking.status} />
                        </td>
                        <td className="py-3 px-4">
                          <Drawer>
                            <DrawerTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-blue-400 hover:text-blue-300"
                                onClick={() =>
                                  setSelectedBookingDetail(booking)
                                }
                              >
                                Ver
                              </Button>
                            </DrawerTrigger>
                            <DrawerContent className="bg-slate-800 border-slate-700 text-white">
                              <BookingDetailDrawer
                                booking={booking}
                                onStatusChange={handleStatusChange}
                                onEdit={() => {
                                  setEditingBooking(booking);
                                  setShowBookingForm(true);
                                }}
                                onDelete={() => deleteBooking(booking.id)}
                              />
                            </DrawerContent>
                          </Drawer>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Booking Detail Drawer */}
      {selectedBookingDetail && (
        <Drawer open={!!selectedBookingDetail}>
          <DrawerContent className="bg-slate-800 border-slate-700 text-white">
            <BookingDetailDrawer
              booking={selectedBookingDetail}
              onStatusChange={handleStatusChange}
              onEdit={() => {
                setEditingBooking(selectedBookingDetail);
                setShowBookingForm(true);
                setSelectedBookingDetail(null);
              }}
              onDelete={() => {
                deleteBooking(selectedBookingDetail.id);
                setSelectedBookingDetail(null);
              }}
              onClose={() => setSelectedBookingDetail(null)}
            />
          </DrawerContent>
        </Drawer>
      )}
    </AppLayout>
  );
}

interface BookingDetailDrawerProps {
  booking: Booking;
  onStatusChange: (bookingId: string, status: Booking["status"]) => void;
  onEdit: () => void;
  onDelete: () => void;
  onClose?: () => void;
}

function BookingDetailDrawer({
  booking,
  onStatusChange,
  onEdit,
  onDelete,
  onClose,
}: BookingDetailDrawerProps) {
  const { fields } = useAppStore();
  const field = fields.find((f) => f.id === booking.field_id);

  return (
    <div className="mx-auto w-full max-w-md p-6 space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-4">Detalles de Reserva</h2>
      </div>

      {/* Booking Details */}
      <div className="space-y-4">
        <div>
          <p className="text-sm text-slate-400">Cliente</p>
          <p className="font-semibold text-white">{booking.customer_name}</p>
        </div>
        <div>
          <p className="text-sm text-slate-400">Teléfono</p>
          <p className="font-semibold text-white">{booking.customer_phone}</p>
        </div>
        <div>
          <p className="text-sm text-slate-400">Cancha</p>
          <p className="font-semibold text-white">{field?.name}</p>
        </div>
        <div>
          <p className="text-sm text-slate-400">Fecha y Hora</p>
          <p className="font-semibold text-white">
            {format(new Date(booking.start_time), "dd/MM/yyyy HH:mm")}
          </p>
        </div>
        <div>
          <p className="text-sm text-slate-400">Duración</p>
          <p className="font-semibold text-white">{booking.duration} minutos</p>
        </div>
        <div>
          <p className="text-sm text-slate-400">Monto</p>
          <p className="font-semibold text-white text-lg">
            <Money amount={booking.amount} />
          </p>
        </div>
        <div>
          <p className="text-sm text-slate-400">Método de Pago</p>
          <p className="font-semibold text-white">
            {booking.payment_method === "cash"
              ? "Efectivo"
              : booking.payment_method.toUpperCase()}
          </p>
        </div>
        <div>
          <p className="text-sm text-slate-400">Estado Actual</p>
          <div className="mt-1">
            <StatusBadge status={booking.status} />
          </div>
        </div>
      </div>

      {/* Status Buttons */}
      <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-700">
        <Button
          size="sm"
          variant="outline"
          onClick={() => onStatusChange(booking.id, "pending")}
          className={`${
            booking.status === "pending"
              ? "bg-yellow-900 border-yellow-700"
              : "bg-slate-700 border-slate-600 hover:bg-slate-600"
          } text-white`}
        >
          Pendiente
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onStatusChange(booking.id, "confirmed")}
          className={`${
            booking.status === "confirmed"
              ? "bg-blue-900 border-blue-700"
              : "bg-slate-700 border-slate-600 hover:bg-slate-600"
          } text-white`}
        >
          Confirmado
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onStatusChange(booking.id, "checked_in")}
          className={`${
            booking.status === "checked_in"
              ? "bg-green-900 border-green-700"
              : "bg-slate-700 border-slate-600 hover:bg-slate-600"
          } text-white`}
        >
          Check-in
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onStatusChange(booking.id, "completed")}
          className={`${
            booking.status === "completed"
              ? "bg-emerald-900 border-emerald-700"
              : "bg-slate-700 border-slate-600 hover:bg-slate-600"
          } text-white`}
        >
          Completado
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onStatusChange(booking.id, "no_show")}
          className={`${
            booking.status === "no_show"
              ? "bg-gray-800 border-gray-700"
              : "bg-slate-700 border-slate-600 hover:bg-slate-600"
          } text-white`}
        >
          No Asistió
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => onStatusChange(booking.id, "cancelled")}
          className={`${
            booking.status === "cancelled"
              ? "bg-red-900 border-red-700"
              : "bg-slate-700 border-slate-600 hover:bg-slate-600"
          } text-white`}
        >
          Cancelar
        </Button>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 pt-4 border-t border-slate-700">
        <Button
          onClick={onEdit}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
        >
          Editar
        </Button>
        <Button
          onClick={onDelete}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white"
        >
          Eliminar
        </Button>
        {onClose && (
          <Button
            onClick={onClose}
            variant="outline"
            className="flex-1 bg-slate-700 hover:bg-slate-600 border-slate-600 text-white"
          >
            Cerrar
          </Button>
        )}
      </div>
    </div>
  );
}
