"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppLayout } from "@/src/components/app-layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAppStore } from "@/lib/store";
import { Money } from "@/src/components/money";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import { Plus, Edit2, Trash2 } from "lucide-react";
import type { PricingRule } from "@/types";

const dayLabels: Record<number, string> = {
  0: "Lunes",
  1: "Martes",
  2: "Miércoles",
  3: "Jueves",
  4: "Viernes",
  5: "Sábado",
  6: "Domingo",
};

const pricingSchema = z.object({
  name: z.string().min(1, "Nombre requerido"),
  days: z.array(z.string()),
  start_hour: z.string(),
  end_hour: z.string(),
  price_30: z.coerce.number().min(0),
  price_60: z.coerce.number().min(0),
  price_90: z.coerce.number().min(0),
});

type PricingFormData = z.infer<typeof pricingSchema>;

export default function PricingPage() {
  const router = useRouter();
  const { user, pricingRules, selectedVenue } = useAppStore();
  const [venuePricing, setVenuePricing] = useState<PricingRule[]>([]);
  const [editingRule, setEditingRule] = useState<PricingRule | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [simulatorDay, setSimulatorDay] = useState("0");
  const [simulatorTime, setSimulatorTime] = useState("18:00");
  const [simulatorDuration, setSimulatorDuration] = useState<
    "30" | "60" | "90"
  >("60");

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
    const filtered = pricingRules.filter((r) => r.venue_id === selectedVenue);
    setVenuePricing(filtered);
  }, [user, router, pricingRules, selectedVenue]);

  if (!user) return null;

  // Simulator
  const getSimulatedPrice = () => {
    const hour = parseInt(simulatorTime.split(":")[0]);
    const minute = parseInt(simulatorTime.split(":")[1]);
    const currentMinutes = hour * 60 + minute;

    for (const rule of venuePricing) {
      if (!rule.days.includes(parseInt(simulatorDay))) continue;

      const [startHour, startMin] = rule.start_hour.split(":").map(Number);
      const startMinutes = startHour * 60 + startMin;

      const [endHour, endMin] = rule.end_hour.split(":").map(Number);
      const endMinutes = endHour * 60 + endMin;

      if (currentMinutes >= startMinutes && currentMinutes < endMinutes) {
        if (simulatorDuration === "30") return rule.price_30;
        if (simulatorDuration === "60") return rule.price_60;
        if (simulatorDuration === "90") return rule.price_90;
      }
    }

    return 0; // No rule found
  };

  return (
    <AppLayout title="Gestión de Tarifas">
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">Reglas de Tarifas</h1>
          <Drawer open={showForm} onOpenChange={setShowForm}>
            <DrawerTrigger asChild>
              <Button
                onClick={() => setEditingRule(null)}
                className="bg-red-500 hover:bg-red-600 text-white"
              >
                <Plus size={18} className="mr-2" />
                Nueva Regla
              </Button>
            </DrawerTrigger>
            <DrawerContent className="bg-slate-800 border-slate-700 text-white">
              <div className="mx-auto w-full max-w-md p-6">
                <h2 className="text-lg font-semibold mb-4">
                  {editingRule ? "Editar" : "Crear"} Regla de Tarifa
                </h2>
                <PricingForm
                  editingRule={editingRule}
                  onSubmit={() => setShowForm(false)}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingRule(null);
                  }}
                />
              </div>
            </DrawerContent>
          </Drawer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Rules List */}
          <div className="lg:col-span-2 space-y-4">
            {venuePricing.map((rule) => (
              <Card key={rule.id} className="bg-slate-800 border-slate-700 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {rule.name}
                    </h3>
                    <p className="text-sm text-slate-400 mt-1">
                      {rule.days.map((d) => dayLabels[d]).join(", ")}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-slate-700">
                  <div>
                    <p className="text-xs text-slate-400">Horario</p>
                    <p className="font-semibold text-white">
                      {rule.start_hour} - {rule.end_hour}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-slate-700">
                  <div>
                    <p className="text-xs text-slate-400">30 min</p>
                    <p className="font-semibold text-red-500">
                      <Money amount={rule.price_30} />
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">60 min</p>
                    <p className="font-semibold text-red-500">
                      <Money amount={rule.price_60} />
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">90 min</p>
                    <p className="font-semibold text-red-500">
                      <Money amount={rule.price_90} />
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Drawer open={showForm && editingRule?.id === rule.id}>
                    <DrawerTrigger asChild>
                      <Button
                        onClick={() => {
                          setEditingRule(rule);
                          setShowForm(true);
                        }}
                        variant="outline"
                        className="flex-1 bg-blue-900 hover:bg-blue-800 border-blue-700 text-blue-100"
                      >
                        <Edit2 size={16} className="mr-2" />
                        Editar
                      </Button>
                    </DrawerTrigger>
                    <DrawerContent className="bg-slate-800 border-slate-700 text-white">
                      <div className="mx-auto w-full max-w-md p-6">
                        <h2 className="text-lg font-semibold mb-4">
                          Editar Regla
                        </h2>
                        <PricingForm
                          editingRule={rule}
                          onSubmit={() => setShowForm(false)}
                          onCancel={() => {
                            setShowForm(false);
                            setEditingRule(null);
                          }}
                        />
                      </div>
                    </DrawerContent>
                  </Drawer>

                  <Button
                    variant="outline"
                    className="flex-1 bg-red-900 hover:bg-red-800 border-red-700 text-red-100"
                  >
                    <Trash2 size={16} className="mr-2" />
                    Eliminar
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Simulator */}
          <Card className="bg-slate-800 border-slate-700 p-6 h-fit">
            <h3 className="text-lg font-semibold text-white mb-4">
              Simulador de Precios
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-slate-300 block mb-2">Día</label>
                <Select value={simulatorDay} onValueChange={setSimulatorDay}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700 text-white">
                    {Object.entries(dayLabels).map(([day, label]) => (
                      <SelectItem key={day} value={day}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm text-slate-300 block mb-2">
                  Hora
                </label>
                <Input
                  type="time"
                  value={simulatorTime}
                  onChange={(e) => setSimulatorTime(e.target.value)}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>

              <div>
                <label className="text-sm text-slate-300 block mb-2">
                  Duración
                </label>
                <Select
                  value={simulatorDuration}
                  onValueChange={(v) => setSimulatorDuration(v as any)}
                >
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-700 text-white">
                    <SelectItem value="30">30 minutos</SelectItem>
                    <SelectItem value="60">60 minutos</SelectItem>
                    <SelectItem value="90">90 minutos</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="pt-4 border-t border-slate-700">
                <p className="text-sm text-slate-400 mb-2">Precio Resultante</p>
                <p className="text-3xl font-bold text-red-500">
                  <Money amount={getSimulatedPrice()} />
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}

interface PricingFormProps {
  editingRule?: PricingRule | null;
  onSubmit: () => void;
  onCancel: () => void;
}

function PricingForm({ editingRule, onSubmit, onCancel }: PricingFormProps) {
  const form = useForm<PricingFormData>({
    resolver: zodResolver(pricingSchema),
    defaultValues: editingRule
      ? {
          name: editingRule.name,
          days: editingRule.days.map(String),
          start_hour: editingRule.start_hour,
          end_hour: editingRule.end_hour,
          price_30: editingRule.price_30,
          price_60: editingRule.price_60,
          price_90: editingRule.price_90,
        }
      : {
          name: "",
          days: ["0"],
          start_hour: "18:00",
          end_hour: "23:00",
          price_30: 30,
          price_60: 80,
          price_90: 120,
        },
  });

  const handleSubmit = (data: PricingFormData) => {
    console.log("Pricing rule saved:", data);
    onSubmit();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-300">Nombre de Regla</FormLabel>
              <FormControl>
                <Input
                  placeholder="Ej: Hora Punta"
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
          name="days"
          render={() => (
            <FormItem>
              <FormLabel className="text-slate-300">Días Aplicables</FormLabel>
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(dayLabels).map(([day, label]) => (
                  <label
                    key={day}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      value={day}
                      {...form.register("days")}
                      className="w-4 h-4"
                    />
                    <span className="text-xs text-slate-300">{label[0]}</span>
                  </label>
                ))}
              </div>
              <FormMessage className="text-red-400" />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="start_hour"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Hora Inicio</FormLabel>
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
            name="end_hour"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Hora Fin</FormLabel>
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
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-white">Precios</h4>
          <div className="grid grid-cols-3 gap-2">
            <FormField
              control={form.control}
              name="price_30"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs text-slate-300">
                    30 min
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="30"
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
              name="price_60"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs text-slate-300">
                    60 min
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="80"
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
              name="price_90"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs text-slate-300">
                    90 min
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="120"
                      {...field}
                      className="bg-slate-700 border-slate-600 text-white"
                    />
                  </FormControl>
                  <FormMessage className="text-red-400" />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="flex gap-2 pt-4">
          <Button
            type="submit"
            className="flex-1 bg-red-500 hover:bg-red-600 text-white"
          >
            Guardar Regla
          </Button>
          <Button
            type="button"
            onClick={onCancel}
            variant="outline"
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white border-slate-600"
          >
            Cancelar
          </Button>
        </div>
      </form>
    </Form>
  );
}
