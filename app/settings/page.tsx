"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppLayout } from "@/src/components/app-layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash2, UserPlus } from "lucide-react";

const businessSettingsSchema = z.object({
  venue_name: z.string().min(1),
  address: z.string().min(1),
  district: z.string().min(1),
  phone: z.string().min(1),
  whatsapp: z.string().min(1),
  instagram: z.string().optional(),
  tolerance_minutes: z.coerce.number().min(0),
  cleaning_buffer_minutes: z.coerce.number().min(0),
  requires_deposit: z.boolean(),
  deposit_percentage: z.coerce.number().min(0).max(100),
  cancellation_policy: z.string(),
});

type BusinessSettingsFormData = z.infer<typeof businessSettingsSchema>;

export default function SettingsPage() {
  const router = useRouter();
  const { user, venues, selectedVenue, businessSettings } = useAppStore();
  const venue = venues.find((v) => v.id === selectedVenue);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user || !venue) return null;

  const mockUsers = [
    {
      id: "1",
      name: "Juan Admin",
      email: "juan@pichangealo.pe",
      role: "admin",
    },
    {
      id: "2",
      name: "María Recepción",
      email: "maria@pichangealo.pe",
      role: "receptionist",
    },
    {
      id: "3",
      name: "Carlos Viewer",
      email: "carlos@pichangealo.pe",
      role: "viewer",
    },
  ];

  return (
    <AppLayout title="Configuración">
      <div className="p-8">
        <Tabs defaultValue="business" className="w-full">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="business" className="text-white">
              Negocio
            </TabsTrigger>
            <TabsTrigger value="hours" className="text-white">
              Horarios
            </TabsTrigger>
            <TabsTrigger value="rules" className="text-white">
              Reglas
            </TabsTrigger>
            <TabsTrigger value="users" className="text-white">
              Usuarios
            </TabsTrigger>
          </TabsList>

          {/* Business Tab */}
          <TabsContent value="business">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">
                Datos del Negocio
              </h2>
              <BusinessForm venue={venue} />
            </Card>
          </TabsContent>

          {/* Hours Tab */}
          <TabsContent value="hours">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">
                Horarios de Operación
              </h2>
              <HoursForm businessSettings={businessSettings} />
            </Card>
          </TabsContent>

          {/* Rules Tab */}
          <TabsContent value="rules">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h2 className="text-2xl font-bold text-white mb-6">
                Reglas del Negocio
              </h2>
              <RulesForm businessSettings={businessSettings} />
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <div className="space-y-6">
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-white">Usuarios</h2>
                  <Button className="bg-red-500 hover:bg-red-600 text-white">
                    <UserPlus size={18} className="mr-2" />
                    Invitar Usuario
                  </Button>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-700">
                      <TableHead className="text-slate-300">Nombre</TableHead>
                      <TableHead className="text-slate-300">Email</TableHead>
                      <TableHead className="text-slate-300">Rol</TableHead>
                      <TableHead className="text-slate-300">Acciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockUsers.map((u) => (
                      <TableRow key={u.id} className="border-slate-700">
                        <TableCell className="text-white">{u.name}</TableCell>
                        <TableCell className="text-slate-300">
                          {u.email}
                        </TableCell>
                        <TableCell className="text-slate-300 capitalize">
                          {u.role === "admin" && "Administrador"}
                          {u.role === "receptionist" && "Recepcionista"}
                          {u.role === "viewer" && "Lectura"}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 size={16} />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}

interface BusinessFormProps {
  venue: any;
}

function BusinessForm({ venue }: BusinessFormProps) {
  const form = useForm<BusinessSettingsFormData>({
    resolver: zodResolver(businessSettingsSchema),
    defaultValues: {
      venue_name: venue.name,
      address: venue.address,
      district: venue.district,
      phone: venue.phone,
      whatsapp: venue.whatsapp,
      instagram: venue.instagram,
      tolerance_minutes: 15,
      cleaning_buffer_minutes: 10,
      requires_deposit: true,
      deposit_percentage: 30,
      cancellation_policy:
        "Cancelaciones hasta 24 horas antes: 100% de reembolso.",
    },
  });

  const onSubmit = (data: BusinessSettingsFormData) => {
    console.log("Business settings saved:", data);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 max-w-2xl"
      >
        <FormField
          control={form.control}
          name="venue_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-300">
                Nombre del Negocio
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </FormControl>
              <FormMessage className="text-red-400" />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Dirección</FormLabel>
                <FormControl>
                  <Input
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
            name="district"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Distrito</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </FormControl>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Teléfono</FormLabel>
                <FormControl>
                  <Input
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
            name="whatsapp"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">WhatsApp</FormLabel>
                <FormControl>
                  <Input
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
          name="instagram"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-300">Instagram</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </FormControl>
              <FormMessage className="text-red-400" />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="bg-red-500 hover:bg-red-600 text-white font-semibold"
        >
          Guardar Cambios
        </Button>
      </form>
    </Form>
  );
}

interface HoursFormProps {
  businessSettings: any;
}

const dayLabels = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];

function HoursForm({ businessSettings }: HoursFormProps) {
  const [hours, setHours] = useAppStore((state) => [state.businessSettings]);

  return (
    <div className="space-y-4 max-w-2xl">
      {dayLabels.map((day, index) => (
        <Card key={day} className="bg-slate-700 border-slate-600 p-4">
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer flex-1">
              <span className="text-white font-medium min-w-24">{day}</span>
            </label>

            <div className="flex items-center gap-2">
              <input
                type="time"
                defaultValue="08:00"
                className="px-3 py-1 bg-slate-800 border border-slate-600 rounded text-white text-sm"
              />
              <span className="text-slate-300">-</span>
              <input
                type="time"
                defaultValue="23:00"
                className="px-3 py-1 bg-slate-800 border border-slate-600 rounded text-white text-sm"
              />
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <span className="text-slate-300 text-sm">Cerrado</span>
              <Switch />
            </label>
          </div>
        </Card>
      ))}

      <Button className="bg-red-500 hover:bg-red-600 text-white font-semibold">
        Guardar Horarios
      </Button>
    </div>
  );
}

interface RulesFormProps {
  businessSettings: any;
}

function RulesForm({ businessSettings }: RulesFormProps) {
  const rulesSchema = z.object({
    tolerance_minutes: z.coerce.number().min(0),
    cleaning_buffer_minutes: z.coerce.number().min(0),
    requires_deposit: z.boolean(),
    deposit_percentage: z.coerce.number().min(0).max(100),
    cancellation_policy: z.string(),
  });

  type RulesFormData = z.infer<typeof rulesSchema>;

  const form = useForm<RulesFormData>({
    resolver: zodResolver(rulesSchema),
    defaultValues: {
      tolerance_minutes: 15,
      cleaning_buffer_minutes: 10,
      requires_deposit: true,
      deposit_percentage: 30,
      cancellation_policy:
        "Cancelaciones hasta 24 horas antes: 100% de reembolso.",
    },
  });

  const onSubmit = (data: RulesFormData) => {
    console.log("Rules saved:", data);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 max-w-2xl"
      >
        <FormField
          control={form.control}
          name="tolerance_minutes"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-300">
                Tolerancia de Llegada (minutos)
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </FormControl>
              <p className="text-xs text-slate-400 mt-1">
                Tiempo permitido después de la hora de inicio
              </p>
              <FormMessage className="text-red-400" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="cleaning_buffer_minutes"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-300">
                Buffer de Limpieza (minutos)
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  {...field}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </FormControl>
              <p className="text-xs text-slate-400 mt-1">
                Tiempo mínimo entre reservas para limpieza
              </p>
              <FormMessage className="text-red-400" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="requires_deposit"
          render={({ field }) => (
            <FormItem className="flex items-center justify-between rounded-lg border border-slate-600 p-4">
              <div>
                <FormLabel className="text-slate-300">Requiere Seña</FormLabel>
                <p className="text-xs text-slate-400 mt-1">
                  ¿Cobrar seña en reservas?
                </p>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="deposit_percentage"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-300">
                Porcentaje de Seña (%)
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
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
          name="cancellation_policy"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-300">
                Política de Cancelación
              </FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  className="bg-slate-700 border-slate-600 text-white"
                  rows={4}
                />
              </FormControl>
              <FormMessage className="text-red-400" />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="bg-red-500 hover:bg-red-600 text-white font-semibold"
        >
          Guardar Reglas
        </Button>
      </form>
    </Form>
  );
}
