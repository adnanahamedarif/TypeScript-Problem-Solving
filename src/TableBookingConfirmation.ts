//https://phi-lab-next.vercel.app/b14/a4


type Booking={
    name:string;
    guests:number;
    time:string;
};


const formatBookingConfirmation = (booking:Booking):string => {
    return `${booking.name}'s table for ${booking.guests} guests is confirmed at ${booking.time}.`;
  
};