import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useCreateBookingMutation } from '@/features/api/apiSlice';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  date: z.string().min(1, 'Select a date'),
  timeSlot: z.string().min(1, 'Select a time slot'),
  notes: z.string().max(500, 'Notes too long').optional()
});

export function BookingForm({ expertId, slotGroups, defaultDate, defaultTime, onSuccess }) {
  const [createBooking, { isLoading }] = useCreateBookingMutation();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      date: defaultDate || '',
      timeSlot: defaultTime || '',
      notes: ''
    }
  });

  const selectedDate = watch('date');
  const slotsForDate = slotGroups.find((group) => group.date === selectedDate)?.slots || [];

  useEffect(() => {
    if (defaultDate) setValue('date', defaultDate);
    if (defaultTime) setValue('timeSlot', defaultTime);
  }, [defaultDate, defaultTime, setValue]);

  const onSubmit = async (values) => {
    try {
      await createBooking({
        expertId,
        name: values.name,
        email: values.email,
        phone: values.phone,
        date: values.date,
        timeSlot: values.timeSlot,
        notes: values.notes || ''
      }).unwrap();

      toast.success('Booking created successfully');
      reset({
        name: '',
        email: values.email,
        phone: '',
        date: values.date,
        timeSlot: '',
        notes: ''
      });

      if (onSuccess) onSuccess();
    } catch (error) {
      toast.error(error?.data?.message || 'Unable to create booking');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-lg border bg-white p-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" {...register('name')} />
          {errors.name ? <p className="text-xs text-red-600">{errors.name.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register('email')} />
          {errors.email ? <p className="text-xs text-red-600">{errors.email.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" {...register('phone')} />
          {errors.phone ? <p className="text-xs text-red-600">{errors.phone.message}</p> : null}
        </div>
        <div className="space-y-2">
          <Label>Date</Label>
          <Select value={watch('date')} onValueChange={(value) => {
            setValue('date', value, { shouldValidate: true });
            setValue('timeSlot', '', { shouldValidate: true });
          }}>
            <SelectTrigger>
              <SelectValue placeholder="Select date" />
            </SelectTrigger>
            <SelectContent>
              {slotGroups.map((group) => (
                <SelectItem key={group.date} value={group.date}>
                  {group.date}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.date ? <p className="text-xs text-red-600">{errors.date.message}</p> : null}
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label>Time Slot</Label>
          <Select value={watch('timeSlot')} onValueChange={(value) => setValue('timeSlot', value, { shouldValidate: true })}>
            <SelectTrigger>
              <SelectValue placeholder="Select time slot" />
            </SelectTrigger>
            <SelectContent>
              {slotsForDate.map((slot) => (
                <SelectItem key={slot.time} value={slot.time} disabled={slot.isBooked}>
                  {slot.time} {slot.isBooked ? '(Booked)' : ''}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.timeSlot ? <p className="text-xs text-red-600">{errors.timeSlot.message}</p> : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" {...register('notes')} placeholder="Optional notes" />
        {errors.notes ? <p className="text-xs text-red-600">{errors.notes.message}</p> : null}
      </div>

      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Submitting...' : 'Book Session'}
      </Button>
    </form>
  );
}
