import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Booking } from '../booking';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://chefrent-ii-default-rtdb.europe-west1.firebasedatabase.app//bookings.json';

  saveBooking(booking: Booking) {
    return this.http.post<{ name: string }>(this.url, booking);
  }

  getBookings() {
    return this.http.get<Record<string, Booking> | null>(this.url);
  }
}