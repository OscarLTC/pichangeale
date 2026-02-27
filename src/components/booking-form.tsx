'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useAppStore } from '@/lib/store';
import type { Booking } from '@/types';
import { generateId } from '@/lib/utils';

const bookingSchema = z.object({
  field_id: z.string().min(1, 'Selecciona una cancha'),
  customer_name: z.string().min(1, 'Nombre requerido'),
  customer_phone: z.string().min(1, 'Teléfono requerido'),
  date: z.string().min(1, 'Fecha requerida'),
  time: z.string().min(1, 'Hora requerida'),
  duration: z.enum(['30', '60', '90']),
  amount: z.coerce.number().min(0, 'Monto requerido'),
  payment_method: z.enum(['cash', 'yape', 'plin', 'card']),
  notes: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingFormProps {
  editingBooking?: Booking;
  onSubmit: (booking: Booking) => void;
  onCancel: () => void;
}

export function BookingForm({
  editingBooking,
  onSubmit,
  onCancel,
}: BookingFormProps) {
  const { fields, selectedVenue, bookings, addBooking, updateBooking } =
    useAppStore();
  const venueFields = fields.filter((f) => f.venue_id === selectedVenue && f.is_active);

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: editingBooking
      ? {
          field_id: editingBooking.field_id,
          customer_name: editingBooking.customer_name,
          customer_phone: editingBooking.customer_phone,
          date: editingBooking.start_time.split('T')[0],
          time: editingBooking.start_time.split('T')[1].slice(0, 5),
          duration: editingBooking.duration.toString() as '30' | '60' | '90',
          amount: editingBooking.amount,
          payment_method: editingBooking.payment_method,
          notes: editingBooking.notes,
        }
      : {
          field_id: venueFields[0]?.id || '',
          customer_name: '',
          customer_phone: '',
          date: new Date().toISOString().split('T')[0],
          time: '18:00',
          duration: '60',
          amount: 100,
          payment_method: 'cash',
        },
  });

  const handleFormSubmit = (data: BookingFormData) => {
    // Validar conflictos de reservas
    const startTime = `${data.date}T${data.time}:00`;
    const startDate = new Date(startTime);
    const endDate = new Date(
      startDate.getTime() + parseInt(data.duration) * 60000
    );

    const hasConflict = bookings.some((booking) => {
      if (
        editingBooking &&
        booking.id === editingBooking.id
      ) {
        return false;
      }
      if (booking.field_id !== data.field_id) return false;
      if (booking.status === 'cancelled') return false;

      const bookingStart = new Date(booking.start_time);
      const bookingEnd = new Date(
        bookingStart.getTime() + booking.duration * 60000
      );

      return startDate < bookingEnd && endDate > bookingStart;
    });

    if (hasConflict) {
      alert('Conflicto: Ya existe una reserva en ese horario');
      return;
    }

    const newBooking: Booking = {
      id: editingBooking?.id || generateId(),
      venue_id: selectedVenue,
      field_id: data.field_id,
      customer_id: `customer-${generateId()}`,
      customer_name: data.customer_name,
      customer_phone: data.customer_phone,
      start_time: startTime,
      duration: parseInt(data.duration) as 30 | 60 | 90,
      status: editingBooking?.status || 'pending',
      amount: data.amount,
      payment_method: data.payment_method,
      notes: data.notes,
      created_at: editingBooking?.created_at || new Date().toISOString(),
    };

    if (editingBooking) {
      updateBooking(newBooking);
    } else {
      addBooking(newBooking);
    }

    onSubmit(newBooking);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="customer_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Cliente</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Nombre completo"
                    {...field}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="customer_phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Teléfono</FormLabel>
                <FormControl>
                  <Input
                    placeholder="+51 987654321"
                    {...field}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="field_id"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-300">Cancha</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-slate-800 border-slate-700 text-white">
                  {venueFields.map((f) => (
                    <SelectItem key={f.id} value={f.id}>
                      {f.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-red-400" />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Fecha</FormLabel>
                <FormControl>
                  <Input
                    type="date"
                    {...field}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Hora</FormLabel>
                <FormControl>
                  <Input
                    type="time"
                    {...field}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Duración</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-slate-800 border-slate-700 text-white">
                    <SelectItem value="30">30 min</SelectItem>
                    <SelectItem value="60">60 min</SelectItem>
                    <SelectItem value="90">90 min</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="amount"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Monto (S/.)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="100"
                    {...field}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="payment_method"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Pago</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-slate-800 border-slate-700 text-white">
                    <SelectItem value="cash">Efectivo</SelectItem>
                    <SelectItem value="yape">Yape</SelectItem>
                    <SelectItem value="plin">Plin</SelectItem>
                    <SelectItem value="card">Tarjeta</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-300">Notas</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Anotaciones adicionales..."
                  {...field}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </FormControl>
              <FormMessage className="text-red-400" />
            </FormItem>
          )}
        />

        <div className="flex gap-2 pt-4">
          <Button
            type="submit"
            className="flex-1 bg-red-500 hover:bg-red-600 text-white"
          >
            {editingBooking ? 'Actualizar' : 'Crear'} Reserva
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white border-slate-600"
          >
            Cancelar
          </Button>
        </div>
      </form>
    </Form>
  );
}
