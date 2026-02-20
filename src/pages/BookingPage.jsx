import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { BookingForm } from '@/components/BookingForm';
import { useGetExpertByIdQuery } from '@/features/api/apiSlice';
import { Button } from '@/components/ui/button';

export function BookingPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const defaultDate = searchParams.get('date') || '';
  const defaultTime = searchParams.get('time') || '';

  const { data, isLoading, isError, error, refetch } = useGetExpertByIdQuery(id, {
    pollingInterval: 5000,
    refetchOnFocus: true,
    refetchOnReconnect: true
  });

  const expert = data?.data;
  const available = useMemo(() => expert?.availableSlotsByDate || [], [expert]);

  if (isLoading) return <p className="text-sm">Loading booking data...</p>;

  if (isError) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error?.data?.message || 'Failed to load booking form'}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Book Session with {expert.name}</h1>
          <p className="text-sm text-muted-foreground">Booked slots are disabled and refreshed every 5 seconds.</p>
        </div>
        <Button variant="outline" asChild>
          <Link to={`/experts/${id}`}>Back to Expert</Link>
        </Button>
      </div>

      <BookingForm
        expertId={id}
        slotGroups={available}
        defaultDate={defaultDate}
        defaultTime={defaultTime}
        onSuccess={refetch}
      />
    </div>
  );
}
