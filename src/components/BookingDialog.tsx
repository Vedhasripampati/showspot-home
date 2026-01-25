import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { useCreateBooking, useProcessPayment } from "@/hooks/useBookings";
import { useToast } from "@/hooks/use-toast";
import { Movie } from "@/hooks/useMovies";
import { Calendar, Clock, Users, CreditCard, Loader2, CheckCircle } from "lucide-react";
import { format, addDays } from "date-fns";

interface BookingDialogProps {
  movie: Movie;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const showTimes = ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"];

const BookingDialog = ({ movie, open, onOpenChange }: BookingDialogProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const createBooking = useCreateBooking();
  const processPayment = useProcessPayment();

  const [step, setStep] = useState<"details" | "payment" | "success">("details");
  const [seats, setSeats] = useState(1);
  const [showDate, setShowDate] = useState(format(addDays(new Date(), 1), "yyyy-MM-dd"));
  const [showTime, setShowTime] = useState(showTimes[0]);
  const [bookingId, setBookingId] = useState<string | null>(null);

  const totalAmount = seats * movie.ticket_price;

  const handleBooking = async () => {
    if (!user) {
      toast({
        title: "Please sign in",
        description: "You need to be signed in to book tickets.",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    try {
      const booking = await createBooking.mutateAsync({
        movie_id: movie.id,
        seats,
        total_amount: totalAmount,
        show_date: showDate,
        show_time: showTime,
      });

      setBookingId(booking.id);
      setStep("payment");
    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "There was an error creating your booking. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handlePayment = async () => {
    if (!bookingId) return;

    try {
      await processPayment.mutateAsync(bookingId);
      setStep("success");
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "There was an error processing your payment. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleClose = () => {
    setStep("details");
    setSeats(1);
    setBookingId(null);
    onOpenChange(false);
  };

  // Generate next 7 days
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const date = addDays(new Date(), i + 1);
    return {
      value: format(date, "yyyy-MM-dd"),
      label: format(date, "EEE, MMM d"),
    };
  });

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-card border-border max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">
            {step === "details" && "Book Tickets"}
            {step === "payment" && "Payment"}
            {step === "success" && "Booking Confirmed!"}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {movie.title}
          </DialogDescription>
        </DialogHeader>

        {step === "details" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-foreground flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Select Date
              </Label>
              <Select value={showDate} onValueChange={setShowDate}>
                <SelectTrigger className="bg-secondary border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {availableDates.map((date) => (
                    <SelectItem key={date.value} value={date.value}>
                      {date.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-foreground flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Select Time
              </Label>
              <Select value={showTime} onValueChange={setShowTime}>
                <SelectTrigger className="bg-secondary border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {showTimes.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-foreground flex items-center gap-2">
                <Users className="h-4 w-4" />
                Number of Seats
              </Label>
              <Input
                type="number"
                min={1}
                max={Math.min(10, movie.available_seats)}
                value={seats}
                onChange={(e) => setSeats(Math.max(1, Math.min(10, parseInt(e.target.value) || 1)))}
                className="bg-secondary border-border"
              />
              <p className="text-xs text-muted-foreground">
                {movie.available_seats} seats available • ₹{movie.ticket_price} per ticket
              </p>
            </div>

            <div className="bg-secondary p-4 rounded-lg">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Tickets ({seats}x)</span>
                <span className="text-foreground">₹{totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold">
                <span className="text-foreground">Total</span>
                <span className="text-primary">₹{totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <Button 
              onClick={handleBooking} 
              className="w-full" 
              disabled={createBooking.isPending}
            >
              {createBooking.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Proceed to Payment"
              )}
            </Button>
          </div>
        )}

        {step === "payment" && (
          <div className="space-y-4">
            <div className="bg-secondary p-4 rounded-lg space-y-2">
              <p className="text-sm text-muted-foreground">Movie: {movie.title}</p>
              <p className="text-sm text-muted-foreground">Date: {showDate}</p>
              <p className="text-sm text-muted-foreground">Time: {showTime}</p>
              <p className="text-sm text-muted-foreground">Seats: {seats}</p>
              <div className="border-t border-border pt-2 mt-2">
                <p className="font-bold text-foreground">Total: ₹{totalAmount.toFixed(2)}</p>
              </div>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg text-center">
              <CreditCard className="h-12 w-12 mx-auto text-primary mb-2" />
              <p className="text-sm text-muted-foreground">
                This is a mock payment. Click below to simulate payment.
              </p>
            </div>

            <Button 
              onClick={handlePayment} 
              className="w-full" 
              disabled={processPayment.isPending}
            >
              {processPayment.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing Payment...
                </>
              ) : (
                <>
                  <CreditCard className="mr-2 h-4 w-4" />
                  Pay ₹{totalAmount.toFixed(2)}
                </>
              )}
            </Button>
          </div>
        )}

        {step === "success" && (
          <div className="text-center space-y-4 py-4">
            <CheckCircle className="h-16 w-16 mx-auto text-green-500" />
            <div>
              <h3 className="text-lg font-bold text-foreground">Payment Successful!</h3>
              <p className="text-muted-foreground text-sm mt-1">
                Your booking has been confirmed.
              </p>
            </div>
            <div className="bg-secondary p-4 rounded-lg text-left space-y-1">
              <p className="text-sm text-muted-foreground">
                Booking ID: <span className="text-foreground font-mono">{bookingId?.slice(0, 8).toUpperCase()}</span>
              </p>
              <p className="text-sm text-muted-foreground">Movie: <span className="text-foreground">{movie.title}</span></p>
              <p className="text-sm text-muted-foreground">Date: <span className="text-foreground">{showDate}</span></p>
              <p className="text-sm text-muted-foreground">Time: <span className="text-foreground">{showTime}</span></p>
              <p className="text-sm text-muted-foreground">Seats: <span className="text-foreground">{seats}</span></p>
            </div>
            <Button onClick={handleClose} className="w-full">
              Done
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BookingDialog;
