import { Calendar, Clock, CheckCircle2, User } from "lucide-react";
const Scheduling = () => {
  const appointments = [{
    time: "9:00 AM",
    name: "Sarah M.",
    type: "Consultation",
    status: "confirmed"
  }, {
    time: "11:30 AM",
    name: "New Booking",
    type: "Auto-scheduled",
    status: "new"
  }, {
    time: "2:00 PM",
    name: "James K.",
    type: "Follow-up",
    status: "confirmed"
  }];
  const calendarDays = [{
    day: "Mon",
    date: 9,
    hasAppointment: true
  }, {
    day: "Tue",
    date: 10,
    hasAppointment: false
  }, {
    day: "Wed",
    date: 11,
    hasAppointment: true,
    isToday: true
  }, {
    day: "Thu",
    date: 12,
    hasAppointment: true
  }, {
    day: "Fri",
    date: 13,
    hasAppointment: false
  }];
  return <section id="scheduling" className="relative py-32 overflow-hidden bg-muted/30">
      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Calendar className="w-4 h-4" />
                Smart Scheduling
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Automatic{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Appointment Booking
                </span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">Your AI receptionist does not just answer calls. It seamlessly integrates with your calendar to find available slots and confirm bookings instantly.</p>
              
              {/* Feature list */}
              <div className="space-y-4">
                {["Syncs with Google Calendar, Outlook & more", "Checks availability in real-time", "Sends automatic confirmations", "Handles rescheduling & cancellations"].map((feature, i) => <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                      <CheckCircle2 className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{feature}</span>
                  </div>)}
              </div>
            </div>

            {/* Visual - Calendar Interface */}
            <div className="relative">
              {/* Soft glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 blur-3xl" />
              
              {/* Calendar Card */}
              <div className="relative bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-r from-primary to-accent p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-white" />
                      <span className="text-white font-semibold">December 2024</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-white/50" />
                      <div className="w-2 h-2 rounded-full bg-white/50" />
                      <div className="w-2 h-2 rounded-full bg-white/50" />
                    </div>
                  </div>
                </div>

                {/* Week View */}
                <div className="p-4 border-b border-border">
                  <div className="flex justify-between">
                    {calendarDays.map((day, i) => <div key={i} className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${day.isToday ? 'bg-primary text-primary-foreground' : ''}`}>
                        <span className={`text-xs ${day.isToday ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                          {day.day}
                        </span>
                        <span className={`text-lg font-semibold ${day.isToday ? '' : 'text-foreground'}`}>
                          {day.date}
                        </span>
                        {day.hasAppointment && <div className={`w-1.5 h-1.5 rounded-full ${day.isToday ? 'bg-primary-foreground' : 'bg-primary'}`} />}
                      </div>)}
                  </div>
                </div>

                {/* Appointments List */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">Today's Schedule</span>
                    <span className="text-xs text-muted-foreground">3 appointments</span>
                  </div>
                  
                  {appointments.map((apt, i) => <div key={i} className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${apt.status === 'new' ? 'bg-primary/5 border-primary/30 animate-pulse' : 'bg-muted/30 border-border'}`}>
                      <div className="flex items-center gap-2 min-w-[80px]">
                        <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">{apt.time}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <User className="w-3.5 h-3.5 text-muted-foreground" />
                          <span className={`text-sm ${apt.status === 'new' ? 'text-primary font-medium' : 'text-foreground'}`}>
                            {apt.name}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">{apt.type}</span>
                      </div>
                      {apt.status === 'new' && <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                          Just booked
                        </span>}
                    </div>)}
                </div>

                {/* Footer */}
                <div className="px-4 pb-4">
                  <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">AI Receptionist</p>
                      <p className="text-sm text-foreground">"I've scheduled your appointment for 11:30 AM."</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Scheduling;