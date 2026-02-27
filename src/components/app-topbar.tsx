'use client';

import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Search } from 'lucide-react';

interface AppTopbarProps {
  title?: string;
}

export function AppTopbar({ title }: AppTopbarProps) {
  const { venues, selectedVenue, setSelectedVenue, user, bookings } =
    useAppStore();
  const [searchQuery, setSearchQuery] = useState('');

  // Búsqueda global en reservas
  const searchResults = bookings.filter((b) =>
    b.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.customer_phone.includes(searchQuery)
  );

  return (
    <div className="h-16 bg-slate-800 border-b border-slate-700 flex items-center justify-between px-6">
      <div>
        {title && <h1 className="text-lg font-semibold text-white">{title}</h1>}
      </div>

      <div className="flex items-center gap-4">
        {/* Venue Selector */}
        <Select value={selectedVenue} onValueChange={setSelectedVenue}>
          <SelectTrigger className="w-48 bg-slate-700 border-slate-600 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-slate-700 text-white">
            {venues.map((venue) => (
              <SelectItem key={venue.id} value={venue.id}>
                {venue.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input
            placeholder="Buscar cliente, teléfono..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 w-64 bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
          />
          {searchQuery && searchResults.length > 0 && (
            <div className="absolute top-full mt-1 left-0 right-0 bg-slate-700 border border-slate-600 rounded-lg shadow-lg z-50 max-h-48 overflow-y-auto">
              {searchResults.slice(0, 5).map((booking) => (
                <div
                  key={booking.id}
                  className="px-3 py-2 text-sm text-slate-300 border-b border-slate-600 last:border-0 hover:bg-slate-600 cursor-pointer"
                >
                  <p className="font-medium text-white">{booking.customer_name}</p>
                  <p className="text-xs">{booking.customer_phone}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-white">{user?.name}</p>
            <p className="text-xs text-slate-400">{user?.role}</p>
          </div>
          <Avatar className="w-8 h-8 bg-red-500">
            <AvatarFallback className="bg-red-500 text-white text-xs font-bold">
              {user?.name
                ?.split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  );
}
