import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';
import { 
  getAllBookingsLocal, 
  getAllMessagesLocal, 
  BookingData, 
  MessageData,
  deleteBookingLocal,
  deleteMessageLocal
} from '../lib/indexedDB';
import { 
  Calendar, 
  MessageSquare, 
  Trash2, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  LayoutDashboard,
  ChevronRight,
  RefreshCcw
} from 'lucide-react';
import { format } from 'date-fns';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<'bookings' | 'messages'>('bookings');
  const [bookings, setBookings] = useState<BookingData[]>([]);
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [b, m] = await Promise.all([
        getAllBookingsLocal(),
        getAllMessagesLocal()
      ]);
      // Sort by newest first
      setBookings(b.sort((a, b) => b.createdAt - a.createdAt));
      setMessages(m.sort((a, b) => b.createdAt - a.createdAt));
    } catch (error) {
      console.error('Error fetching local data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteBooking = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      await deleteBookingLocal(id);
      setBookings(bookings.filter(b => b.id !== id));
    }
  };

  const handleDeleteMessage = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      await deleteMessageLocal(id);
      setMessages(messages.filter(m => m.id !== id));
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              <LayoutDashboard className="w-10 h-10 text-blue-600" />
              Admin Dashboard
            </h1>
            <p className="text-slate-500 mt-2">Manage your local bookings and inquiries (Stored in Browser)</p>
          </div>
          <button 
            onClick={fetchData}
            className="flex items-center gap-2 bg-white px-6 py-3 rounded-2xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
          >
            <RefreshCcw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh Data
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 bg-white p-2 rounded-2xl border border-slate-100 w-fit">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${
              activeTab === 'bookings' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <Calendar className="w-5 h-5" />
            Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2 ${
              activeTab === 'messages' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            Messages ({messages.length})
          </button>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {activeTab === 'bookings' ? (
              bookings.length === 0 ? (
                <div className="text-center py-24 bg-white rounded-[40px] border border-dashed border-slate-200">
                  <Calendar className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                  <p className="text-slate-400 font-medium">No bookings found in this browser.</p>
                </div>
              ) : (
                bookings.map((booking) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="flex flex-col lg:flex-row justify-between gap-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider">
                            {booking.serviceType}
                          </span>
                          <span className="text-slate-400 text-sm">
                            Submitted: {format(booking.createdAt, 'MMM dd, yyyy HH:mm')}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">{booking.name}</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12">
                          <div className="flex items-center gap-3 text-slate-600">
                            <Calendar className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">{format(new Date(booking.date), 'MMMM dd, yyyy')}</span>
                          </div>
                          <div className="flex items-center gap-3 text-slate-600">
                            <Clock className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">{booking.time}</span>
                          </div>
                          <div className="flex items-center gap-3 text-slate-600">
                            <Phone className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">{booking.phone}</span>
                          </div>
                          <div className="flex items-center gap-3 text-slate-600">
                            <Mail className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">{booking.email}</span>
                          </div>
                          <div className="flex items-start gap-3 text-slate-600 md:col-span-2">
                            <MapPin className="w-5 h-5 text-blue-500 mt-1 shrink-0" />
                            <span className="font-medium">{booking.address}</span>
                          </div>
                        </div>
                        
                        {booking.message && (
                          <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-2">Message</p>
                            <p className="text-slate-700">{booking.message}</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex lg:flex-col justify-end gap-3">
                        <button
                          onClick={() => handleDeleteBooking(booking.id!)}
                          className="p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition-all flex items-center justify-center gap-2 font-bold"
                        >
                          <Trash2 className="w-5 h-5" />
                          <span className="lg:hidden">Delete</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )
            ) : (
              messages.length === 0 ? (
                <div className="text-center py-24 bg-white rounded-[40px] border border-dashed border-slate-200">
                  <MessageSquare className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                  <p className="text-slate-400 font-medium">No messages found in this browser.</p>
                </div>
              ) : (
                messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="flex flex-col lg:flex-row justify-between gap-8">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                          <span className="px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">
                            {msg.subject}
                          </span>
                          <span className="text-slate-400 text-sm">
                            Sent: {format(msg.createdAt, 'MMM dd, yyyy HH:mm')}
                          </span>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-6">{msg.name}</h3>
                        
                        <div className="flex flex-wrap gap-6 mb-6">
                          <div className="flex items-center gap-3 text-slate-600">
                            <Mail className="w-5 h-5 text-blue-500" />
                            <span className="font-medium">{msg.email}</span>
                          </div>
                        </div>
                        
                        <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-2">Message Content</p>
                          <p className="text-slate-700 leading-relaxed">{msg.message}</p>
                        </div>
                      </div>
                      
                      <div className="flex lg:flex-col justify-end gap-3">
                        <button
                          onClick={() => handleDeleteMessage(msg.id!)}
                          className="p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition-all flex items-center justify-center gap-2 font-bold"
                        >
                          <Trash2 className="w-5 h-5" />
                          <span className="lg:hidden">Delete</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
