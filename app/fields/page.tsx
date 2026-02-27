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
import { Plus, Edit2, Trash2, MapPin, Users } from "lucide-react";
import type { Field } from "@/types";

const fieldSchema = z.object({
  name: z.string().min(1, "Nombre requerido"),
  type: z.enum(["futbol5", "futbol6", "futbol7", "futbol11", "otro"]),
  capacity: z.coerce.number().min(1),
  base_price: z.coerce.number().min(0),
});

type FieldFormData = z.infer<typeof fieldSchema>;

export default function FieldsPage() {
  const router = useRouter();
  const { user, fields, selectedVenue } = useAppStore();
  const [venueFields, setVenueFields] = useState<Field[]>([]);
  const [editingField, setEditingField] = useState<Field | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
    const filtered = fields.filter((f) => f.venue_id === selectedVenue);
    setVenueFields(filtered);
  }, [user, router, fields, selectedVenue]);

  if (!user) return null;

  const typeLabels: Record<string, string> = {
    futbol5: "Fútbol 5",
    futbol6: "Fútbol 6",
    futbol7: "Fútbol 7",
    futbol11: "Fútbol 11",
    otro: "Otro",
  };

  return (
    <AppLayout title="Gestión de Canchas">
      <div className="p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">Canchas Disponibles</h1>
          <Drawer open={showForm} onOpenChange={setShowForm}>
            <DrawerTrigger asChild>
              <Button
                onClick={() => setEditingField(null)}
                className="bg-red-500 hover:bg-red-600 text-white"
              >
                <Plus size={18} className="mr-2" />
                Nueva Cancha
              </Button>
            </DrawerTrigger>
            <DrawerContent className="bg-slate-800 border-slate-700 text-white">
              <div className="mx-auto w-full max-w-md p-6">
                <h2 className="text-lg font-semibold mb-4">
                  {editingField ? "Editar" : "Crear"} Cancha
                </h2>
                <FieldForm
                  editingField={editingField}
                  onSubmit={() => setShowForm(false)}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingField(null);
                  }}
                />
              </div>
            </DrawerContent>
          </Drawer>
        </div>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {venueFields.map((field) => (
            <Card
              key={field.id}
              className={`border-slate-700 p-6 ${
                field.is_active ? "bg-slate-800" : "bg-slate-900"
              }`}
            >
              {/* Status Badge */}
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-white">
                  {field.name}
                </h3>
                <span
                  className={`px-3 py-1 rounded text-xs font-semibold ${
                    field.is_active
                      ? "bg-green-900 text-green-100"
                      : "bg-gray-900 text-gray-100"
                  }`}
                >
                  {field.is_active ? "Activa" : "Inactiva"}
                </span>
              </div>

              {/* Field Type */}
              <div className="mb-4 text-slate-400 text-sm">
                <p className="font-medium text-white mb-2">
                  {typeLabels[field.type]}
                </p>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-4 pb-4 border-b border-slate-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Users size={16} />
                    <span className="text-sm">Capacidad</span>
                  </div>
                  <span className="font-semibold text-white">
                    {field.capacity} personas
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 text-sm">Precio Base</span>
                  <span className="font-semibold text-red-500">
                    <Money amount={field.base_price} />
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <Drawer open={showForm && editingField?.id === field.id}>
                  <DrawerTrigger asChild>
                    <Button
                      onClick={() => {
                        setEditingField(field);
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
                        Editar Cancha
                      </h2>
                      <FieldForm
                        editingField={field}
                        onSubmit={() => setShowForm(false)}
                        onCancel={() => {
                          setShowForm(false);
                          setEditingField(null);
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
      </div>
    </AppLayout>
  );
}

interface FieldFormProps {
  editingField?: Field | null;
  onSubmit: () => void;
  onCancel: () => void;
}

function FieldForm({ editingField, onSubmit, onCancel }: FieldFormProps) {
  const form = useForm<FieldFormData>({
    resolver: zodResolver(fieldSchema),
    defaultValues: editingField
      ? {
          name: editingField.name,
          type: editingField.type,
          capacity: editingField.capacity,
          base_price: editingField.base_price,
        }
      : {
          name: "",
          type: "futbol6",
          capacity: 12,
          base_price: 100,
        },
  });

  const handleSubmit = (data: FieldFormData) => {
    console.log("Field saved:", data);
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
              <FormLabel className="text-slate-300">Nombre</FormLabel>
              <FormControl>
                <Input
                  placeholder="Ej: Cancha 1"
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
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-300">Tipo</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="bg-slate-800 border-slate-700 text-white">
                  <SelectItem value="futbol5">Fútbol 5</SelectItem>
                  <SelectItem value="futbol6">Fútbol 6</SelectItem>
                  <SelectItem value="futbol7">Fútbol 7</SelectItem>
                  <SelectItem value="futbol11">Fútbol 11</SelectItem>
                  <SelectItem value="otro">Otro</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage className="text-red-400" />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="capacity"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Capacidad</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="10"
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
            name="base_price"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-300">Precio Base</FormLabel>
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
        </div>

        <div className="flex gap-2 pt-4">
          <Button
            type="submit"
            className="flex-1 bg-red-500 hover:bg-red-600 text-white"
          >
            Guardar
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
