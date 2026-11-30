export interface IBookTicket {
  event_id: number;
  tickets_booked: number;
}

export interface ICreateBooking {
  event_id: number;
  attendee_id: number;
  tickets_booked: number;
  total_price: number;
  status: "confirmed" | "cancelled";
}

export interface IBookingWithEvent {
  id: number;

  event_id: number;
  event_title: string;
  event_date: string;
  event_location: string;

  tickets_booked: number;
  total_price: string;
  status: string;
  created_at: string;
}
