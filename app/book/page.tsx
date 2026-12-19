import BookingScreen from "@/components/booking/BookingScreen";
import { isMeetingType, meetingTypes } from "@/app/data/booking";

// Links such as /book?type=media open on that meeting type.
export default function BookPage({ searchParams }: { searchParams: { type?: string } }) {
  const initial = isMeetingType(searchParams.type) ? searchParams.type : meetingTypes[0].id;
  return (
    <main>
      <BookingScreen initialType={initial} />
    </main>
  );
}
