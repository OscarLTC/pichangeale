"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { useAppStore } from "@/lib/store";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { format } from "date-fns";
import { Calendar, TrendingUp, Percent, Clock } from "lucide-react";
import { AppLayout } from "@/src/components/app-layout";
import { Money } from "@/src/components/money";
import { StatusBadge } from "@/src/components/status-badge";

export default function DashboardPage() {
  const router = useRouter();
  const { user, bookings, selectedVenue, selectedDate } = useAppStore();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) return null;

  // KPIs
  const today = new Date().toISOString().split("T")[0];
  const bookingsToday = bookings.filter(
    (b) => b.start_time.split("T")[0] === today && b.venue_id === selectedVenue,
  );

  const confirmedToday = bookingsToday.filter(
    (b) => b.status === "confirmed" || b.status === "checked_in",
  ).length;

  const estimatedIncome = bookingsToday.reduce((sum, b) => sum + b.amount, 0);

  const occupancyPercentage = Math.round((bookingsToday.length / 12) * 100);

  // Upcoming bookings
  const upcomingBookings = bookings
    .filter((b) => {
      const bookingDate = new Date(b.start_time);
      const nowDate = new Date();
      return (
        bookingDate >= nowDate &&
        b.venue_id === selectedVenue &&
        (b.status === "confirmed" || b.status === "pending")
      );
    })
    .sort(
      (a, b) =>
        new Date(a.start_time).getTime() - new Date(b.start_time).getTime(),
    )
    .slice(0, 3);

  // Hourly occupancy data
  const hourlyData = [
    { hour: "08:00", bookings: 2, capacity: 4 },
    { hour: "10:00", bookings: 3, capacity: 4 },
    { hour: "12:00", bookings: 1, capacity: 4 },
    { hour: "14:00", bookings: 4, capacity: 4 },
    { hour: "16:00", bookings: 2, capacity: 4 },
    { hour: "18:00", bookings: 4, capacity: 4 },
    { hour: "20:00", bookings: 3, capacity: 4 },
    { hour: "22:00", bookings: 2, capacity: 4 },
  ];

  // Revenue trend (últimos 7 días)
  const revenueData = [
    { day: "Lun", amount: 450 },
    { day: "Mar", amount: 520 },
    { day: "Mié", amount: 480 },
    { day: "Jue", amount: 610 },
    { day: "Vie", amount: 850 },
    { day: "Sab", amount: 1200 },
    { day: "Dom", amount: 680 },
  ];

  return (
    <AppLayout title="Dashboard">
      <div className="p-8">
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  Reservas Hoy
                </p>
                <p className="text-3xl font-bold text-white mt-2">
                  {confirmedToday}
                </p>
              </div>
              <Calendar className="text-red-500" size={24} />
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  Ingreso Estimado Hoy
                </p>
                <p className="text-3xl font-bold text-white mt-2">
                  <Money amount={estimatedIncome} />
                </p>
              </div>
              <TrendingUp className="text-green-500" size={24} />
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  Ocupación %
                </p>
                <p className="text-3xl font-bold text-white mt-2">
                  {occupancyPercentage}%
                </p>
              </div>
              <Percent className="text-blue-500" size={24} />
            </div>
          </Card>

          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-slate-400 text-sm font-medium">
                  Próxima Reserva
                </p>
                <p className="text-lg font-bold text-white mt-2">
                  {upcomingBookings.length > 0
                    ? format(new Date(upcomingBookings[0].start_time), "HH:mm")
                    : "N/A"}
                </p>
              </div>
              <Clock className="text-purple-500" size={24} />
            </div>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Ocupación por horas */}
          <Card className="bg-slate-800 border-slate-700 p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4">
              Ocupación por Horas
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis
                  dataKey="hour"
                  stroke="#94a3b8"
                  style={{ fontSize: "12px" }}
                />
                <YAxis stroke="#94a3b8" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #475569",
                  }}
                />
                <Bar dataKey="bookings" fill="#ff2d2d" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Ingresos últimos 7 días */}
          <Card className="bg-slate-800 border-slate-700 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">
              Ingresos (7 días)
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis
                  dataKey="day"
                  stroke="#94a3b8"
                  style={{ fontSize: "12px" }}
                />
                <YAxis stroke="#94a3b8" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #475569",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#ff2d2d"
                  strokeWidth={2}
                  dot={{ fill: "#ff2d2d", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Próximas Reservas */}
        <Card className="bg-slate-800 border-slate-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Próximas 3 Reservas
          </h3>
          <div className="space-y-3">
            {upcomingBookings.length > 0 ? (
              upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 bg-slate-700 rounded-lg border border-slate-600"
                >
                  <div>
                    <p className="font-semibold text-white">
                      {booking.customer_name}
                    </p>
                    <p className="text-sm text-slate-400">
                      {format(new Date(booking.start_time), "dd/MM/yyyy HH:mm")}{" "}
                      - {booking.duration} min
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Money amount={booking.amount} />
                    <StatusBadge status={booking.status} />
                  </div>
                </div>
              ))
            ) : (
              <p className="text-slate-400 text-center py-8">
                No hay reservas próximas
              </p>
            )}
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
