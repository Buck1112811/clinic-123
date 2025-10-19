'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { useLanguage } from '@/lib/contexts';
import { getAdminSession, clearAdminSession } from '@/lib/auth';
import { Clinic, AppointmentSlot, BookingRequest } from '@/lib/types';
import DatePicker from '@/components/DatePicker';

export default function AdminSlotsPage() {
  const params = useParams();
  const router = useRouter();
  const { language, t } = useLanguage();
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [slots, setSlots] = useState<AppointmentSlot[]>([]);
  const [bookings, setBookings] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingSlot, setEditingSlot] = useState<AppointmentSlot | null>(null);

  // Form state for creating/editing slots
  const [formData, setFormData] = useState({
    date: '',
    startTime: '',
    duration: 30,
    notes: '',
    notesJa: '',
  });

  useEffect(() => {
    // Check authentication
    const session = getAdminSession();
    if (!session || session.clinicId !== params.id) {
      router.push('/admin');
      return;
    }

    fetchData();
  }, [params.id, router]);

  const fetchData = async () => {
    try {
      const [clinicRes, slotsRes, bookingsRes] = await Promise.all([
        fetch(`/api/clinics/${params.id}`),
        fetch(`/api/slots?clinicId=${params.id}`),
        fetch(`/api/bookings?clinicId=${params.id}`),
      ]);

      if (clinicRes.ok) setClinic(await clinicRes.json());
      if (slotsRes.ok) setSlots(await slotsRes.json());
      if (bookingsRes.ok) setBookings(await bookingsRes.json());
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    clearAdminSession();
    router.push('/admin');
  };

  const handleCreateSlot = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/slots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clinicId: params.id,
          ...formData,
        }),
      });

      if (response.ok) {
        setShowCreateModal(false);
        setFormData({
          date: '',
          startTime: '',
          duration: 30,
          notes: '',
          notesJa: '',
        });
        fetchData();
      }
    } catch (error) {
      console.error('Failed to create slot:', error);
    }
  };

  const handleUpdateSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlot) return;

    try {
      const response = await fetch(`/api/slots/${editingSlot.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setEditingSlot(null);
        setFormData({
          date: '',
          startTime: '',
          duration: 30,
          notes: '',
          notesJa: '',
        });
        fetchData();
      }
    } catch (error) {
      console.error('Failed to update slot:', error);
    }
  };

  const handleDeleteSlot = async (slotId: string) => {
    if (!confirm('Are you sure you want to delete this slot?')) return;

    try {
      const response = await fetch(`/api/slots/${slotId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchData();
      }
    } catch (error) {
      console.error('Failed to delete slot:', error);
    }
  };

  const handleUpdateBookingStatus = async (bookingId: string, status: 'confirmed' | 'rejected') => {
    try {
      const response = await fetch(`/api/bookings/${bookingId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });

      if (response.ok) {
        fetchData();
      }
    } catch (error) {
      console.error('Failed to update booking:', error);
    }
  };

  const openEditModal = (slot: AppointmentSlot) => {
    setEditingSlot(slot);
    setFormData({
      date: slot.date,
      startTime: slot.startTime,
      duration: slot.duration,
      notes: slot.notes || '',
      notesJa: slot.notesJa || '',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-neutral-600">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Admin Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-neutral-900">
                {t.admin.dashboard}
              </h1>
              {clinic && (
                <p className="text-neutral-600 mt-1">
                  {language === 'ja' ? clinic.nameJa : clinic.name}
                </p>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              {t.admin.logout}
            </motion.button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Appointment Slots Section */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-neutral-900">{t.admin.manageSlots}</h2>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-sm"
            >
              {t.admin.createSlot}
            </motion.button>
          </div>

          {slots.length > 0 ? (
            <div className="grid gap-4">
              {slots.map(slot => (
                <motion.div
                  key={slot.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl p-6 shadow-soft"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="text-lg font-bold text-neutral-900">
                          {format(new Date(slot.date), 'MMM dd, yyyy')}
                        </span>
                        <span className="text-lg font-semibold text-primary-600">
                          {slot.startTime}
                        </span>
                        <span className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm rounded-full">
                          {slot.duration} {t.slots.minutes}
                        </span>
                        <span className={`px-3 py-1 text-sm rounded-full ${
                          slot.status === 'available' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-neutral-100 text-neutral-600'
                        }`}>
                          {slot.status}
                        </span>
                      </div>
                      {slot.notes && (
                        <p className="text-neutral-600 text-sm">
                          {language === 'ja' && slot.notesJa ? slot.notesJa : slot.notes}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => openEditModal(slot)}
                        className="px-4 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        {t.common.edit}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDeleteSlot(slot.id)}
                        className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        {t.common.delete}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl">
              <p className="text-neutral-500">{t.slots.noSlots}</p>
            </div>
          )}
        </section>

        {/* Booking Requests Section */}
        <section>
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">{t.admin.bookingRequests}</h2>
          {bookings.length > 0 ? (
            <div className="grid gap-4">
              {bookings.map(booking => {
                const slot = slots.find(s => s.id === booking.slotId);
                return (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-xl p-6 shadow-soft"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-neutral-900 mb-1">
                          {booking.patientName}
                        </h3>
                        {slot && (
                          <p className="text-sm text-neutral-600">
                            {format(new Date(slot.date), 'MMM dd, yyyy')} • {slot.startTime}
                          </p>
                        )}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="space-y-2 mb-4">
                      <p className="text-sm text-neutral-600">
                        <span className="font-medium">Email:</span> {booking.patientEmail}
                      </p>
                      <p className="text-sm text-neutral-600">
                        <span className="font-medium">Phone:</span> {booking.patientPhone}
                      </p>
                      {booking.message && (
                        <p className="text-sm text-neutral-600">
                          <span className="font-medium">Message:</span> {booking.message}
                        </p>
                      )}
                    </div>
                    {booking.status === 'pending' && (
                      <div className="flex gap-3">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleUpdateBookingStatus(booking.id, 'confirmed')}
                          className="flex-1 px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                        >
                          {t.admin.confirmBooking}
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleUpdateBookingStatus(booking.id, 'rejected')}
                          className="flex-1 px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
                        >
                          {t.admin.rejectBooking}
                        </motion.button>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl">
              <p className="text-neutral-500">{t.admin.noBookings}</p>
            </div>
          )}
        </section>
      </div>

      {/* Create/Edit Slot Modal */}
      <AnimatePresence>
        {(showCreateModal || editingSlot) && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowCreateModal(false);
                setEditingSlot(null);
              }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <div className="fixed inset-0 z-50 overflow-y-auto">
              <div className="flex min-h-full items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  className="bg-white rounded-2xl shadow-soft-lg max-w-md w-full p-6"
                >
                  <h3 className="text-xl font-bold text-neutral-900 mb-6">
                    {editingSlot ? t.admin.editSlot : t.admin.createSlot}
                  </h3>
                  <form onSubmit={editingSlot ? handleUpdateSlot : handleCreateSlot} className="space-y-4">
                    <DatePicker
                      value={formData.date}
                      onChange={(date) => setFormData({ ...formData, date })}
                      label={t.admin.slotDate}
                      required
                      min={format(new Date(), 'yyyy-MM-dd')}
                    />
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">
                        {t.admin.slotTime} *
                      </label>
                      <input
                        type="time"
                        required
                        value={formData.startTime}
                        onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                        className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">
                        {t.admin.slotDuration} *
                      </label>
                      <select
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: Number(e.target.value) })}
                        className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value={15}>15 minutes</option>
                        <option value={30}>30 minutes</option>
                        <option value={45}>45 minutes</option>
                        <option value={60}>60 minutes</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">
                        {t.admin.slotNotes} (EN)
                      </label>
                      <textarea
                        rows={2}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-1">
                        {t.admin.slotNotes} (JA)
                      </label>
                      <textarea
                        rows={2}
                        value={formData.notesJa}
                        onChange={(e) => setFormData({ ...formData, notesJa: e.target.value })}
                        className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                      />
                    </div>
                    <div className="flex gap-3 pt-4">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-xl hover:from-primary-600 hover:to-primary-700"
                      >
                        {t.common.save}
                      </motion.button>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setShowCreateModal(false);
                          setEditingSlot(null);
                        }}
                        className="flex-1 px-4 py-3 bg-neutral-100 text-neutral-700 font-medium rounded-xl hover:bg-neutral-200"
                      >
                        {t.common.cancel}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              </div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

