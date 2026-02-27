# Guía de Extensión - Pichangealo Admin

Este documento explica cómo extender y personalizar el sistema.

## 🔌 Conectar Backend Real

### 1. Reemplazar Store Actions

El store en `src/lib/store.ts` actualmente usa datos mock. Para conectar un backend:

```typescript
// Ejemplo: Antes (mock)
login: (email: string, password: string) => {
  if (email === 'admin@pichangealo.pe' && password === '123456') {
    // ...
  }
}

// Después (con API)
login: async (email: string, password: string) => {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  set({ user: data.user });
  return data.success;
}
```

### 2. Agregar Endpoints de API

Crea archivos en `app/api/`:

```typescript
// app/api/auth/login/route.ts
export async function POST(request: Request) {
  const { email, password } = await request.json();
  // Validar contra BD
  // Retornar usuario y token
}

// app/api/bookings/route.ts
export async function GET() {
  // Obtener reservas de BD
}

export async function POST(request: Request) {
  // Crear nueva reserva
}
```

### 3. Actualizaciones en Componentes

Reemplazar lógica de store con fetch:

```typescript
// Antes
const { bookings } = useAppStore();

// Después
const [bookings, setBookings] = useState([]);

useEffect(() => {
  const fetchBookings = async () => {
    const res = await fetch('/api/bookings');
    const data = await res.json();
    setBookings(data);
  };
  fetchBookings();
}, []);
```

## 🗄️ Integración con Bases de Datos

### Supabase

```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// En el store
const fetchBookings = async () => {
  const { data } = await supabase
    .from('bookings')
    .select('*')
    .eq('venue_id', venueId);
  return data;
};
```

### Firebase

```typescript
import { getFirestore, collection, query, where } from 'firebase/firestore';

const db = getFirestore();
const bookingsRef = collection(db, 'bookings');
const q = query(bookingsRef, where('venue_id', '==', venueId));
```

### PostgreSQL (Prisma)

```typescript
// schema.prisma
model Booking {
  id String @id @default(cuid())
  venueId String
  fieldId String
  customerId String
  startTime DateTime
  duration Int
  status String
  amount Float
  // ...
}

// En API
import { prisma } from '@/lib/prisma';

export async function GET() {
  const bookings = await prisma.booking.findMany();
  return Response.json(bookings);
}
```

## 🔐 Autenticación Real

### NextAuth.js

```typescript
// app/api/auth/[...nextauth]/route.ts
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const handlers = NextAuth({
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        // Validar contra BD
        return user;
      }
    })
  ]
});
```

### Auth.js v5

```typescript
import { auth } from "@/auth";

export async function middleware(request: NextRequest) {
  const session = await auth();
  if (!session) {
    return redirect('/login');
  }
}
```

## 📧 Notificaciones

### WhatsApp/SMS (Twilio)

```typescript
import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function notifyBooking(phone: string, message: string) {
  await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: phone
  });
}
```

### Email (SendGrid/Resend)

```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: 'noreply@pichangealo.pe',
  to: email,
  subject: 'Reserva confirmada',
  html: '<h1>Tu reserva está confirmada</h1>'
});
```

## 💳 Pagos (Stripe)

```typescript
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function createPayment(amount: number) {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount * 100,
    currency: 'pen',
    payment_method_types: ['card']
  });
  return paymentIntent;
}
```

## 📊 Reportes Avanzados

```typescript
// app/reports/page.tsx
export default function ReportsPage() {
  // Agregar filtros por fecha
  // Exportar a PDF/Excel
  // Gráficos avanzados con Recharts
  // Analytics
}
```

## 🌐 Despliegue

### Vercel
```bash
git push origin main
# Se despliega automáticamente
```

### Docker
```dockerfile
FROM node:18
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

### Variables de Entorno

Crear `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
STRIPE_SECRET_KEY=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
```

## 🧪 Testing

```typescript
// __tests__/bookings.test.ts
import { render, screen } from '@testing-library/react';
import { BookingsPage } from '@/app/bookings/page';

describe('Bookings', () => {
  it('displays bookings', () => {
    render(<BookingsPage />);
    expect(screen.getByText('Reservas')).toBeInTheDocument();
  });
});
```

## 🎨 Personalización de Estilos

Editar `app/globals.css` o los colores en Tailwind config:

```css
:root {
  --background: #0B0F14;
  --primary: #FF2D2D;
  /* ... */
}
```

## 🚀 Performance

- Lazy loading de componentes
- Image optimization
- Caching de datos
- Pagination en tablas
- Debouncing en búsquedas

```typescript
import { useState, useCallback } from 'react';

const handleSearch = useCallback(
  debounce((term: string) => {
    // Buscar
  }, 300),
  []
);
```

## 📱 App Móvil

Usar React Native con Expo:

```bash
npx create-expo-app pichangealo-mobile
# Reutilizar API del backend
```

## 🤝 Contribuyendo

1. Crear rama: `git checkout -b feature/nombre`
2. Commit: `git commit -am "Descripción"`
3. Push: `git push origin feature/nombre`
4. PR: Abrir pull request

---

Para preguntas o soporte, contacta al equipo de Pichangealo.
