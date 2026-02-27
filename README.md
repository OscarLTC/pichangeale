# Pichangealo - Admin Web

Sistema B2B de gestión de canchas sintéticas. Plataforma moderna para dueños/encargados de centros deportivos.

## 🚀 Características

### Pantallas Principales
- **Login**: Autenticación mock (credenciales: admin@pichangealo.pe / 123456)
- **Dashboard**: KPIs, gráficos de ocupación e ingresos, próximas reservas
- **Reservas**: Calendario tipo grid con gestión de reservas (crear, editar, cambiar estado, reprogramar, bloquear franja)
- **Canchas**: CRUD de canchas con información detallada
- **Tarifas**: Reglas de tarifas por franja horaria con simulador de precios
- **Configuración**: Datos del negocio, horarios, reglas y gestión de usuarios

### Funcionalidades Principales
- 📅 Gestión de reservas con validación de conflictos
- 💰 Cálculo de precios según reglas de tarifa
- 📊 Dashboard con KPIs en tiempo real
- 🎯 Estados de reserva (pending, confirmed, checked_in, completed, no_show, cancelled)
- ⏱️ Función "Correr Reservas" (Shift) para desplazar múltiples reservas
- 🔍 Búsqueda y filtros
- 📱 Diseño responsive (mobile-first)
- 🌙 Tema dark minimal profesional

## 🛠️ Stack Técnico

- **React 19.2.4** - Framework UI
- **Next.js 16** - Full-stack framework
- **TypeScript** - Type safety
- **Tailwind CSS 4.2** - Styling
- **React Hook Form + Zod** - Formularios y validación
- **Zustand** - State management
- **Recharts** - Visualización de datos
- **Lucide React** - Iconos
- **shadcn/ui** - Componentes base

## 📋 Requisitos

- Node.js 18+
- pnpm (o npm/yarn)

## 🚀 Instalación y Ejecución

```bash
# 1. Instalar dependencias
pnpm install

# 2. Ejecutar desarrollo
pnpm dev

# 3. Abrir en el navegador
# http://localhost:3000
```

## 📊 Datos Mock

El sistema incluye datos mock por defecto:
- 2 sedes (venues)
- 5 canchas disponibles
- 8 clientes
- Reservas para la próxima semana
- 4 reglas de tarifas
- Configuración del negocio

**Credenciales Demo:**
- Email: `admin@pichangealo.pe`
- Contraseña: `123456`

## 📁 Estructura del Proyecto

```
src/
├── types/           # Tipos TypeScript
├── lib/
│   ├── store.ts     # Zustand store
│   ├── mock-data.ts # Datos mock
│   └── utils.ts     # Utilidades
├── components/
│   ├── app-layout.tsx      # Layout principal
│   ├── app-sidebar.tsx     # Sidebar
│   ├── app-topbar.tsx      # Topbar
│   ├── booking-form.tsx    # Formulario de reservas
│   ├── status-badge.tsx    # Badge de estado
│   └── money.tsx           # Formateador de moneda
app/
├── login/          # Pantalla de login
├── dashboard/      # Dashboard
├── bookings/       # Gestión de reservas
├── fields/         # Gestión de canchas
├── pricing/        # Gestión de tarifas
├── settings/       # Configuración
└── layout.tsx      # Layout raíz
```

## 🎨 Paleta de Colores

- **Fondo Principal**: `#0B0F14` (slate-950)
- **Tarjetas**: `#111827` (slate-800)
- **Bordes**: `#1F2937` (slate-700)
- **Acento Rojo Pichangealo**: `#FF2D2D`
- **Textos**: Blanco/Grises

## 🔧 Personalización

### Cambiar Datos Mock
Edita `src/lib/mock-data.ts` para modificar:
- Sedes
- Canchas
- Clientes
- Reservas
- Reglas de tarifas

### Agregar Backend
Reemplaza las llamadas en el store (`src/lib/store.ts`) con API calls reales.

## 📱 Funcionalidades Por Pantalla

### Dashboard
- KPIs: Reservas hoy, ingresos estimados, ocupación %
- Gráficos: Ocupación por horas, ingresos últimos 7 días
- Próximas 3 reservas

### Reservas
- **Vista Día**: Grid de horas con reservas
- **Vista Semana**: Tabla de todas las reservas
- Crear reserva con validación de conflictos
- Editar y cancelar
- Cambiar estado
- "Correr Reservas" (desplazar todas +/- X minutos)
- Panel detalle con todas las acciones

### Canchas
- Listado con estado (activa/inactiva)
- CRUD completo
- Información: tipo, capacidad, precio base

### Tarifas
- Reglas por franja horaria
- Simulador de precios en tiempo real
- Precios por duración (30/60/90 min)

### Configuración
- **Negocio**: Datos, contactos, redes
- **Horarios**: Por día, abrir/cerrar
- **Reglas**: Tolerancia, buffer limpieza, seña
- **Usuarios**: Listado de usuarios y roles

## ✅ Validaciones Implementadas

- ❌ No permitir reservas conflictivas en la misma cancha
- ✓ Duración solo 30/60/90 minutos
- ✓ Cálculo automático de precio según tarifa
- ✓ Estado "check-in" solo si es hoy
- ✓ Email y teléfono validados

## 🔐 Autenticación

Sistema mock simple basado en localStorage. Para producción:
1. Implementar backend con JWT
2. Reemplazar `login()` en el store con API call
3. Persistir sesión en servidor

## 📝 Notas de Desarrollo

- Todos los datos se guardan en memoria (localStorage para sesión)
- Al recargar, los datos mock se recargan
- Ideal para demo, prototipado y desarrollo
- Listo para conectar backend real

## 🎯 Próximos Pasos

- Conectar a base de datos (Supabase, Firebase, etc)
- Implementar autenticación real
- Agregar envío de SMS/WhatsApp
- Reportes avanzados
- App móvil
- Integración con pasarelas de pago

## 📄 Licencia

Proyecto de Pichangealo - 2024

---

**Construido con ❤️ para Pichangealo**
