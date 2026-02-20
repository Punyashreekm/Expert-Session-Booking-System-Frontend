import { Link, useParams } from 'react-router-dom';
import { useGetExpertByIdQuery } from '@/features/api/apiSlice';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function ExpertDetailPage() {
  const { id } = useParams();

  const { data, isLoading, isError, error } = useGetExpertByIdQuery(id, {
    pollingInterval: 5000,
    refetchOnFocus: true,
    refetchOnReconnect: true
  });

  if (isLoading) {
    return <p className="text-sm">Loading expert details...</p>;
  }

  if (isError) {
    return (
      <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error?.data?.message || 'Unable to load expert details.'}
      </div>
    );
  }

  const expert = data?.data;

  return (
    <div className="space-y-6">
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>{expert.name}</CardTitle>
          <CardDescription>{expert.category}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>Experience: {expert.experience} years</p>
          <p>Rating: {expert.rating}/5</p>
          <p>{expert.bio}</p>
        </CardContent>
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Available Slots (Auto-refresh every 5s)</h2>
        <div className="space-y-3">
          {expert.availableSlotsByDate.map((group) => (
            <Card key={group.date} className="bg-white">
              <CardHeader>
                <CardTitle className="text-base">{group.date}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {group.slots.map((slot) => (
                  <Button key={slot.time} variant={slot.isBooked ? 'secondary' : 'outline'} disabled={slot.isBooked} asChild={!slot.isBooked}>
                    {slot.isBooked ? (
                      <span>{slot.time} (Booked)</span>
                    ) : (
                      <Link to={`/experts/${expert._id}/book?date=${group.date}&time=${slot.time}`}>{slot.time}</Link>
                    )}
                  </Button>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Button asChild>
        <Link to={`/experts/${expert._id}/book`}>Go to Booking Form</Link>
      </Button>
    </div>
  );
}
