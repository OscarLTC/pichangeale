import type { BookingStatus } from '@/types';
import { Badge } from '@/components/ui/badge';

interface StatusBadgeProps {
  status: BookingStatus;
}

const statusConfig: Record<
  BookingStatus,
  { label: string; className: string }
> = {
  pending: {
    label: 'Pendiente',
    className: 'bg-yellow-900 text-yellow-100 hover:bg-yellow-900',
  },
  confirmed: {
    label: 'Confirmado',
    className: 'bg-blue-900 text-blue-100 hover:bg-blue-900',
  },
  checked_in: {
    label: 'Check-in',
    className: 'bg-green-900 text-green-100 hover:bg-green-900',
  },
  no_show: {
    label: 'No Asistió',
    className: 'bg-gray-900 text-gray-100 hover:bg-gray-900',
  },
  cancelled: {
    label: 'Cancelado',
    className: 'bg-red-900 text-red-100 hover:bg-red-900',
  },
  completed: {
    label: 'Completado',
    className: 'bg-emerald-900 text-emerald-100 hover:bg-emerald-900',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  return <Badge className={config.className}>{config.label}</Badge>;
}
