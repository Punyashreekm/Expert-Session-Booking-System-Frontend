import { useState } from 'react';
import { useGetBookingsByEmailQuery } from '@/features/api/apiSlice';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const statusVariant = {
  Pending: 'warning',
  Confirmed: 'default',
  Completed: 'success'
};

export function MyBookingsPage() {
  const [emailInput, setEmailInput] = useState('');
  const [email, setEmail] = useState('');

  const { data, isLoading, isError, error } = useGetBookingsByEmailQuery(email, {
    skip: !email
  });

  const bookings = data?.data || [];

  const onSubmit = (e) => {
    e.preventDefault();
    setEmail(emailInput.trim().toLowerCase());
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">My Bookings</h1>
        <p className="text-sm text-muted-foreground">Find your sessions by email.</p>
      </div>

      <form onSubmit={onSubmit} className="flex gap-2 rounded-lg border bg-white p-4">
        <Input
          type="email"
          placeholder="Enter your email"
          value={emailInput}
          onChange={(e) => setEmailInput(e.target.value)}
        />
        <Button type="submit">Search</Button>
      </form>

      {!email ? <p className="text-sm">Enter your email to view bookings.</p> : null}
      {isLoading ? <p className="text-sm">Loading bookings...</p> : null}
      {isError ? (
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error?.data?.message || 'Failed to load bookings'}
        </div>
      ) : null}

      {email && !isLoading && !isError && bookings.length === 0 ? (
        <div className="rounded-md border bg-white p-4 text-sm">No bookings found.</div>
      ) : null}

      {bookings.length > 0 ? (
        <div className="rounded-lg border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Expert</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking._id}>
                  <TableCell>{booking.expert?.name || '-'}</TableCell>
                  <TableCell>{booking.expert?.category || '-'}</TableCell>
                  <TableCell>{booking.date}</TableCell>
                  <TableCell>{booking.timeSlot}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[booking.status] || 'secondary'}>{booking.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : null}
    </div>
  );
}
