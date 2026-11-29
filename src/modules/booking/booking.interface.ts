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
