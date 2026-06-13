// WhatsApp Notification Integration
// Using wa.me URL format to send messages via WhatsApp

export const ADMIN_WHATSAPP = '+62896209282'; // Changed to exact number provided

export interface BookingNotificationData {
  bookingId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  guests: number;
  totalPrice: number;
  services: string[];
  specialRequests: string;
  createdAt: string;
}

/**
 * Generate formatted WhatsApp message for booking notification
 */
export function generateBookingMessage(data: BookingNotificationData): string {
  const serviceLine = data.services.length > 0 
    ? `\nServices: ${data.services.join(', ')}`
    : '';
  
  const specialRequestsLine = data.specialRequests 
    ? `\nSpecial Requests: ${data.specialRequests}`
    : '';

  return `*🏨 NEW BOOKING NOTIFICATION - HYVE HOTEL*

*Booking ID:* ${data.bookingId}
*Guest:* ${data.guestName}
*Email:* ${data.guestEmail}
*Phone:* ${data.guestPhone}

*Booking Details:*
*Check-in:* ${formatDate(data.checkIn)}
*Check-out:* ${formatDate(data.checkOut)}
*Room Type:* ${formatRoomType(data.roomType)}
*Number of Guests:* ${data.guests}
${serviceLine}
${specialRequestsLine}

*Total Price:* $${data.totalPrice.toFixed(2)}
*Booking Created:* ${new Date(data.createdAt).toLocaleString()}

⏰ Please confirm this booking in the admin dashboard.`;
}

/**
 * Format date to readable format
 */
export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  } catch {
    return dateString;
  }
}

/**
 * Format room type to readable format
 */
export function formatRoomType(roomType: string): string {
  const roomMap: Record<string, string> = {
    'standard': 'Standard Room',
    'deluxe': 'Deluxe Room',
    'suite': 'Suite',
    'penthouse': 'Penthouse'
  };
  return roomMap[roomType] || roomType;
}

/**
 * Create WhatsApp message URL
 */
export function createWhatsAppUrl(
  phoneNumber: string,
  message: string
): string {
  // Remove any non-numeric characters from phone number
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  
  // Encode message for URL
  const encodedMessage = encodeURIComponent(message);
  
  // Return wa.me URL format
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

/**
 * Send booking notification via WhatsApp
 * Opens WhatsApp Web with pre-filled message
 */
export function sendBookingNotification(
  bookingData: BookingNotificationData,
  adminPhone: string = ADMIN_WHATSAPP
): void {
  try {
    const message = generateBookingMessage(bookingData);
    const whatsappUrl = createWhatsAppUrl(adminPhone, message);
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    // Store notification in local storage
    const notifications = JSON.parse(
      localStorage.getItem('whatsapp_notifications') || '[]'
    );
    notifications.push({
      ...bookingData,
      sentAt: new Date().toISOString(),
      success: true
    });
    localStorage.setItem('whatsapp_notifications', JSON.stringify(notifications));
  } catch (error) {
    console.error('Failed to send WhatsApp notification:', error);
  }
}

/**
 * Send custom message via WhatsApp
 */
export function sendCustomWhatsAppMessage(
  phoneNumber: string,
  message: string
): void {
  try {
    const whatsappUrl = createWhatsAppUrl(phoneNumber, message);
    window.open(whatsappUrl, '_blank');
  } catch (error) {
    console.error('Failed to send WhatsApp message:', error);
  }
}

/**
 * Get notification history from local storage
 */
export function getNotificationHistory(): BookingNotificationData[] {
  try {
    const data = localStorage.getItem('whatsapp_notifications');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

/**
 * Clear notification history
 */
export function clearNotificationHistory(): void {
  localStorage.removeItem('whatsapp_notifications');
}
