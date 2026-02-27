# 🚀 QUICK START - Pichangealo Admin

**¡Bienvenido! Comienza en 3 pasos:**

## 1️⃣ Instalar & Ejecutar

```bash
# Instalar dependencias
npm install
# o
pnpm install

# Ejecutar servidor de desarrollo
npm run dev
# o
pnpm dev

# Abrir navegador
# http://localhost:3000
```

## 2️⃣ Iniciar Sesión

```
Email:     admin@pichangealo.pe
Password:  123456
```

## 3️⃣ Explorar la App

| Pantalla | URL | Qué Hace |
|----------|-----|----------|
| 🔐 Login | `/login` | Autenticación demo |
| 📊 Dashboard | `/dashboard` | KPIs e ingresos |
| 📅 Reservas | `/bookings` | Gestión de reservas (CORE) |
| 🏟️ Canchas | `/fields` | Listado de canchas |
| 💰 Tarifas | `/pricing` | Precios + simulador |
| ⚙️ Config | `/settings` | Datos del negocio |

---

## 🎯 Funcionalidades Principales

### 📅 Reservas (El corazón del sistema)
- ✅ Crear reserva con validación
- ✅ Cambiar estado (6 opciones)
- ✅ Editar detalles
- ✅ Ver en grid o tabla
- ✅ Correr reservas (+/- minutos)

### 💰 Tarifas
- ✅ Crear reglas por franja horaria
- ✅ Precios por duración (30/60/90 min)
- ✅ Simulador en tiempo real

### 🏟️ Canchas
- ✅ Listar todas las canchas
- ✅ Crear/editar cancha
- ✅ Activar/desactivar

### 🎛️ Configuración
- ✅ Datos de la sede
- ✅ Horarios de operación
- ✅ Reglas del negocio
- ✅ Gestión de usuarios

---

## 🎮 Casos de Uso Comunes

### Crear una Reserva
1. Ir a **Reservas**
2. Hacer click en **Nueva Reserva**
3. Llenar: Cliente, Cancha, Fecha, Hora, Duración, Monto
4. Guardar

### Ver Ocupación del Día
1. Ir a **Dashboard**
2. Ver gráfico "Ocupación por Horas"
3. Ver KPI "Ocupación %"

### Simular Precio
1. Ir a **Tarifas**
2. En el panel derecho, seleccionar: Día, Hora, Duración
3. Ver precio resultante automáticamente

### Correr Todas las Reservas
1. Ir a **Reservas**
2. Seleccionar una cancha
3. Ingresar minutos (+/-)
4. Hacer click **Aplicar**

---

## 🎨 Personalizaciones Rápidas

### Cambiar Colores
Editar `app/globals.css`:
```css
:root {
  --primary: #FF2D2D;  /* Rojo Pichangealo */
  --background: #0B0F14;
  --card: #111827;
}
```

### Cambiar Datos Demo
Editar `src/lib/mock-data.ts`:
```typescript
export const mockVenues = [
  {
    id: 'venue-1',
    name: 'Tu Nombre', // Cambiar aquí
    address: 'Tu Dirección',
    // ...
  }
];
```

### Agregar Más Canchas
En `src/lib/mock-data.ts`, agregar a `mockFields[]`:
```typescript
{
  id: 'field-6',
  name: 'Cancha Nueva',
  type: 'futbol5',
  capacity: 10,
  base_price: 100,
  is_active: true,
  // ...
}
```

---

## 🔍 Estructura Clave

```
├── app/
│   ├── login/        → Pantalla de login
│   ├── dashboard/    → Dashboard con KPIs
│   ├── bookings/     → Gestión de reservas
│   ├── fields/       → CRUD de canchas
│   ├── pricing/      → Tarifas + simulador
│   └── settings/     → Configuración
├── src/
│   ├── types/        → Interfaces TypeScript
│   ├── lib/
│   │   ├── store.ts      → Estado global (Zustand)
│   │   ├── mock-data.ts  → Datos iniciales
│   │   └── utils.ts      → Utilidades
│   └── components/   → Componentes reutilizables
└── components/ui/    → shadcn/ui components
```

---

## 🚀 Deploy en Vercel

```bash
# 1. Push a GitHub
git push origin main

# 2. Ir a vercel.com
# Crear nuevo proyecto desde repo

# 3. Deploy automático ✨
```

---

## 🐛 Troubleshooting

### "Port 3000 ya está en uso"
```bash
# Usar otro puerto
npm run dev -- -p 3001
```

### "Módulos no encontrados"
```bash
# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

### "TypeError en componente"
- Verificar que el store esté inicializado
- Ver que el componente sea `'use client'`

---

## 📚 Más Info

- 📖 **README.md** - Documentación completa
- 🔌 **EXTEND.md** - Guía para agregar backend
- 📝 **CHANGELOG.md** - Historial de cambios
- 🎯 **PROJECT_SUMMARY.md** - Resumen técnico

---

## 💡 Tips

1. **Usar Tabs** - Navega entre vista Día/Semana
2. **Filtrar por Cancha** - En reservas, filtra todas o una específica
3. **Buscar** - En topbar, busca cliente por nombre o teléfono
4. **Dark Mode** - Ya está configurado (tema oscuro)
5. **Responsive** - Prueba en mobile (DevTools F12)

---

## ✨ Próximo Paso

Después de explorar la app:
1. Leer **EXTEND.md** para agregar backend
2. Conectar a Supabase/Firebase/PostgreSQL
3. Implementar autenticación real
4. Agregar notificaciones

---

## 🎉 ¡Listo!

Tu plataforma de gestión de canchas está lista.

**¡Que disfrutes! 🚀**

---

*Versión 1.0.0 | 27 Feb 2024 | Pichangealo*
