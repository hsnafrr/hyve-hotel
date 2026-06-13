# WhatsApp Integration Guide - HYVE HOTEL

## Overview

HYVE HOTEL now includes automated WhatsApp notification integration that sends booking confirmations and details to the admin directly via WhatsApp when customers complete their reservations.

## Features

### Automatic Booking Notifications
- **When**: Triggered at the end of the 6-step booking flow (Step 6 - Confirmation)
- **What**: Sends a formatted message with complete booking details
- **Where**: To admin WhatsApp number: +62 896 20928296
- **How**: Uses WhatsApp Web (wa.me) URL scheme for seamless integration

### Message Content
Each WhatsApp notification includes:
- Booking ID
- Guest name, email, and phone
- Check-in and check-out dates
- Room type
- Number of guests
- Selected services (breakfast, spa, airport transfer, etc.)
- Special requests
- Total booking price
- Booking creation timestamp

### Example Notification
```
🏨 NEW BOOKING NOTIFICATION - HYVE HOTEL

Booking ID: BK123456789
Guest: John Doe
Email: john@example.com
Phone: +62812345678

Booking Details:
Check-in: December 20, 2025
Check-out: December 27, 2025
Room Type: Deluxe Room
Number of Guests: 2
Services: Breakfast, Spa Package, Airport Transfer
Special Requests: High floor preferred

Total Price: $1,500.00
Booking Created: 12/15/2025, 2:30 PM

⏰ Please confirm this booking in the admin dashboard.
```

## Implementation Details

### Technology Stack
- **Frontend Framework**: Next.js 15 with React 19
- **State Management**: Zustand for booking data
- **Integration Method**: WhatsApp Web (wa.me) URL scheme
- **Storage**: Browser localStorage for notification history

### Key Files

#### 1. `/lib/whatsapp.ts` (Main Integration File)
Core utility file handling all WhatsApp functionality:

```typescript
// Send booking notification
sendBookingNotification(bookingData, adminPhoneNumber)

// Generate formatted message
generateBookingMessage(bookingData)

// Create WhatsApp URL
createWhatsAppUrl(phoneNumber, message)

// Get notification history
getNotificationHistory()

// Clear notification history
clearNotificationHistory()
```

#### 2. `/components/booking/step6-confirmation.tsx`
UI component with WhatsApp button integrated:
- Button to send WhatsApp notification
- Status indicator (shows "Sent" after clicking)
- Calls `sendBookingNotification` with booking data

#### 3. `/app/test-whatsapp/page.tsx`
Testing page to demonstrate WhatsApp functionality:
- View at: `http://localhost:3000/test-whatsapp`
- Shows sample booking details
- Test button to send notification

### Admin WhatsApp Number
```
+62 896 20928296
```

## How It Works

### User Flow
1. Customer fills out 6-step booking form
2. At Step 6 (Confirmation), booking is saved to Zustand store
3. Customer sees confirmation page with:
   - Booking details
   - **"Send WhatsApp Notification" button**
   - Option to proceed to dashboard or return home

### Admin Notification Flow
1. Customer clicks "Send WhatsApp Notification"
2. System generates formatted message with all booking details
3. Clicking button opens WhatsApp Web (wa.me) with:
   - Pre-filled message
   - Admin phone number automatically populated
4. Admin can review booking and send confirmation
5. Notification stored in browser localStorage for history

## Usage

### For End Users (Customers)
During booking confirmation (Step 6):
1. Review your booking details
2. Click "Send WhatsApp Notification" button
3. WhatsApp will open with pre-filled message
4. Review message and click send

### For Admins
When you receive WhatsApp notification:
1. Review booking details in the message
2. Log into HYVE HOTEL admin dashboard
3. Confirm booking and process accordingly
4. Reply via WhatsApp if needed

### For Developers
To use WhatsApp notification in code:

```typescript
import { sendBookingNotification } from '@/lib/whatsapp';

const bookingData = {
  bookingId: 'BK123456',
  guestName: 'John Doe',
  guestEmail: 'john@example.com',
  guestPhone: '+62812345678',
  checkIn: '2025-12-20',
  checkOut: '2025-12-27',
  roomType: 'deluxe',
  guests: 2,
  totalPrice: 1500,
  services: ['breakfast', 'spa'],
  specialRequests: 'High floor',
  createdAt: new Date().toISOString(),
};

// Send notification
sendBookingNotification(bookingData);
```

To send custom message:

```typescript
import { sendCustomWhatsAppMessage } from '@/lib/whatsapp';

sendCustomWhatsAppMessage(
  '+62812345678',
  'Your custom message here'
);
```

## Testing

### Test Page
Visit `/test-whatsapp` to test the integration:
- Shows sample booking details
- Test button sends formatted notification
- Verify message appears in WhatsApp

### Local Testing Steps
1. Start dev server: `pnpm dev`
2. Navigate to `/test-whatsapp`
3. Click "Send WhatsApp Notification"
4. WhatsApp Web opens with pre-filled message
5. Review and send to verify functionality

## Data Storage

### Notification History
Notifications are stored in browser localStorage:
- Key: `whatsapp_notifications`
- Format: JSON array
- Includes: All booking data + sent timestamp

### Accessing History
```typescript
import { getNotificationHistory } from '@/lib/whatsapp';

const history = getNotificationHistory();
console.log(history);
```

### Clearing History
```typescript
import { clearNotificationHistory } from '@/lib/whatsapp';

clearNotificationHistory();
```

## Features & Benefits

✅ **Instant Notifications**: Admins notified immediately when bookings are made
✅ **No Backend Required**: Uses WhatsApp Web URL scheme (wa.me)
✅ **Auto-formatted Messages**: Professional, consistent notification format
✅ **Easy Integration**: Simple button click for users
✅ **Booking History**: All notifications stored for reference
✅ **Custom Messages**: Extensible system for other notification types
✅ **Mobile Friendly**: Works on all devices with WhatsApp

## Future Enhancements

### Potential Improvements
1. **Two-Way Messaging**: Admin can reply via WhatsApp and update booking status
2. **Scheduled Notifications**: Send reminders before check-in
3. **SMS Fallback**: If WhatsApp not available
4. **Twilio Integration**: Backend WhatsApp API for automated messages
5. **Notification Templates**: Customizable message formats
6. **Multi-language Support**: Messages in different languages
7. **Webhook Integration**: Connect to booking system for auto-confirmations

## Troubleshooting

### Issue: WhatsApp doesn't open
**Solution**: Ensure you have WhatsApp Web logged in on the same device

### Issue: Message not arriving
**Solution**: Check internet connection and WhatsApp account status

### Issue: Phone number incorrect
**Solution**: Update `ADMIN_WHATSAPP` constant in `/lib/whatsapp.ts`

### Issue: Message formatting wrong
**Solution**: Modify `generateBookingMessage()` function in `/lib/whatsapp.ts`

## Contact & Support

For issues or questions:
- Admin WhatsApp: +62 896 20928296
- Email: info@hyvehotel.com
- Support: +1 (800) HYVE-HOTEL

## License

Part of HYVE HOTEL Premium Booking System
Copyright © 2026 HYVE HOTEL. All rights reserved.
