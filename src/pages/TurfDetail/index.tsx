import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, Clock, Shield, Wifi, Coffee, Wind, Calendar as CalendarIcon, ChevronLeft, ChevronRight, Timer } from 'lucide-react';
import { useTranslation } from '../../hooks/useTranslation';

const MOCK_TURF_DATA = {
    id: '1',
    name: 'Green Field Arena',
    location: 'Sector 62, Noida',
    price: 1200,
    rating: 4.8,
    reviews: 124,
    description: 'Green Field Arena is a premium multi-sport turf facility equipped with high-quality FIFA-approved artificial grass. Perfect for 5-a-side and 7-a-side football matches, as well as box cricket. We provide clean changing rooms, refreshments, and a high-intensity floodlight system for night matches.',
    images: [
        'https://images.unsplash.com/photo-1529900948633-14664539659a?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=1200&auto=format&fit=crop'
    ],
    amenities: [
        { icon: <Shield size={20} />, name: 'amenityChangingRoom' },
        { icon: <Wifi size={20} />, name: 'amenityWiFi' },
        { icon: <Coffee size={20} />, name: 'amenityRefreshments' },
        { icon: <Wind size={20} />, name: 'amenityWater' },
    ],
    slots: [
        { time: '06:00 AM', status: 'available' },
        { time: '07:00 AM', status: 'available' },
        { time: '08:00 AM', status: 'booked' },
        { time: '09:00 AM', status: 'available' },
        { time: '05:00 PM', status: 'available' },
        { time: '06:00 PM', status: 'booked' },
        { time: '07:00 PM', status: 'available' },
        { time: '08:00 PM', status: 'available' },
        { time: '09:00 PM', status: 'available' },
        { time: '10:00 PM', status: 'available' },
    ]
};

const generateSlots = () => {
    const slots = [];
    for (let i = 1; i <= 24; i++) {
        const currentI = i % 24;
        const hour = currentI === 0 ? 12 : currentI > 12 ? currentI - 12 : currentI;
        const ampm = (currentI >= 12 && currentI < 24) ? 'PM' : 'AM';
        
        const nextI = (i + 1) % 24;
        const nextHour = nextI === 0 ? 12 : nextI > 12 ? nextI - 12 : nextI;
        const nextAmpm = (nextI >= 12 && nextI < 24) ? 'PM' : 'AM';
        
        slots.push({
            time: `${hour}:00 ${ampm} – ${nextHour}:00 ${nextAmpm}`,
            status: Math.random() > 0.8 ? 'booked' : 'available'
        });
    }
    return slots;
};

const TurfDetail: React.FC = () => {
    const t = useTranslation();
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
    const [slotTimers, setSlotTimers] = useState<{ [key: string]: number }>({});
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const turf = MOCK_TURF_DATA;
    const dynamicSlots = React.useMemo(() => generateSlots(), []);

    // Countdown logic: Decrease all active timers every second
    React.useEffect(() => {
        const interval = setInterval(() => {
            setSlotTimers(prev => {
                const updated = { ...prev };
                let hasChanged = false;
                
                Object.keys(updated).forEach(slotTime => {
                    if (updated[slotTime] > 0) {
                        updated[slotTime] -= 1;
                        hasChanged = true;
                    }
                    
                    // Auto-release when timer hits 0
                    if (updated[slotTime] === 0) {
                        setSelectedSlots(current => current.filter(s => s !== slotTime));
                        delete updated[slotTime];
                        hasChanged = true;
                    }
                });
                
                return hasChanged ? updated : prev;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const toggleSlot = (slotTime: string) => {
        setSelectedSlots(prev => {
            if (prev.includes(slotTime)) {
                // Deselecting: clear timer
                setSlotTimers(timers => {
                    const newTimers = { ...timers };
                    delete newTimers[slotTime];
                    return newTimers;
                });
                return prev.filter(s => s !== slotTime);
            } else {
                // Selecting: start 10s countdown
                setSlotTimers(timers => ({ ...timers, [slotTime]: 10 }));
                return [...prev, slotTime];
            }
        });
    };

    const handleBook = () => {
        if (selectedSlots.length > 0) {
            navigate('/checkout', { state: { turfId: id, slots: selectedSlots, date: selectedDate } });
        }
    };

    return (
        <div className="pt-24 pb-20 max-w-7xl mx-auto px-4">
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="mb-6 flex items-center text-text-secondary hover:text-primary transition-colors group font-bold"
            >
                <ChevronLeft size={20} className="mr-1 group-hover:-translate-x-1 transition-transform" />
                {t.backToSearch}
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Content - Images & Info */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Image Carousel */}
                    <div className="relative h-[400px] md:h-[500px] rounded-[16px] overflow-hidden group shadow-[0_10px_25px_rgba(0,0,0,0.08)]">
                        <img
                            src={turf.images[activeImageIndex]}
                            className="w-full h-full object-cover transition-all duration-500"
                            alt={turf.name}
                        />

                        {/* Carousel Controls */}
                        <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => setActiveImageIndex(prev => (prev > 0 ? prev - 1 : turf.images.length - 1))}
                                className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-all"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button
                                onClick={() => setActiveImageIndex(prev => (prev < turf.images.length - 1 ? prev + 1 : 0))}
                                className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/20 transition-all"
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>

                        {/* Carousel Indicators */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
                            {turf.images.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImageIndex(idx)}
                                    className={`w-2 h-2 rounded-full transition-all ${idx === activeImageIndex ? 'w-8 bg-primary' : 'bg-white/40'}`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Turf Info */}
                    <div>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                            <h1 className="text-4xl font-black tracking-tighter italic text-text-heading">{turf.name}</h1>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center text-yellow-600">
                                    <Star fill="currentColor" size={20} />
                                    <span className="ml-1 font-bold text-lg text-text-primary">{turf.rating}</span>
                                    <span className="ml-1 text-text-secondary font-bold">({turf.reviews} {t.reviewsLabel})</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center text-text-secondary mb-8 font-bold">
                            <MapPin size={18} className="mr-2 text-primary" />
                            <span>{turf.location}</span>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-text-heading">{t.aboutTurf}</h3>
                            <p className="text-text-primary leading-relaxed text-lg font-medium">
                                {turf.description}
                            </p>
                        </div>

                        {/* Amenities */}
                        <div className="pt-8 border-t border-gray-100 space-y-6">
                            <h3 className="text-xl font-bold text-text-heading">{t.amenitiesLabel}</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {turf.amenities.map((amenity, idx) => (
                                    <div key={idx} className="flex items-center p-4 rounded-[12px] bg-white border border-gray-100 shadow-sm">
                                        <span className="text-primary mr-3">{amenity.icon}</span>
                                        <span className="text-sm font-bold text-text-primary">{t[amenity.name as keyof typeof t] || amenity.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Content - Booking Sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-28 bg-white p-8 rounded-[16px] shadow-[0_10px_25px_rgba(0,0,0,0.08)]">
                        <div className="flex items-baseline justify-between mb-8">
                            <span className="text-3xl font-black text-primary italic">₹{turf.price}</span>
                            <span className="text-text-secondary font-bold">{t.perHour}</span>
                        </div>

                        {/* Date Selection */}
                        <div className="space-y-4 mb-8">
                            <label className="text-sm font-black text-text-description uppercase tracking-widest flex items-center">
                                <CalendarIcon size={16} className="mr-2" />
                                {t.selectDate}
                            </label>
                            <input
                                type="date"
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full bg-white border border-gray-100 rounded-[12px] px-6 py-4 text-text-primary focus:border-primary outline-none transition-colors font-bold shadow-sm"
                            />
                        </div>

                        {/* Slot Selection */}
                        <div className="space-y-4 mb-8">
                            <label className="text-sm font-black text-text-description uppercase tracking-widest flex items-center">
                                <Clock size={16} className="mr-2" />
                                {t.selectSlot}
                            </label>
                            <div className="grid grid-cols-1 gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {dynamicSlots.map((slot: { time: string; status: string }, idx: number) => (
                                    <button
                                        key={idx}
                                        disabled={slot.status === 'booked'}
                                        onClick={() => toggleSlot(slot.time)}
                                        className={`w-full px-6 py-4 rounded-xl text-sm font-bold border transition-all flex justify-between items-center group ${slot.status === 'booked'
                                            ? 'bg-red-500/5 border-red-500/10 text-red-500/40 cursor-not-allowed line-through'
                                            : selectedSlots.includes(slot.time)
                                                ? 'bg-primary border-primary text-black'
                                                : 'bg-white border-gray-100 text-text-primary hover:border-primary/50 shadow-sm mb-1'
                                            }`}
                                    >
                                        <span>{slot.time}</span>
                                        {selectedSlots.includes(slot.time) && (
                                            <div className="flex items-center space-x-2 bg-black/10 px-3 py-1 rounded-full">
                                                <Timer size={14} className="animate-pulse" />
                                                <span className="text-xs font-black">{slotTimers[slot.time]}s</span>
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Total Price Breakdown */}
                        {selectedSlots.length > 0 && (
                            <div className="space-y-3 mb-8 p-4 rounded-[12px] bg-primary/5 border border-primary/10 animate-fade-in">
                                <div className="flex justify-between text-sm">
                                    <span className="text-text-secondary font-bold">{t.rentalFee} ({selectedSlots.length} {selectedSlots.length > 1 ? t.slots : t.slot})</span>
                                    <span className="text-text-primary font-black">₹{turf.price * selectedSlots.length}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-text-secondary font-bold">{t.serviceFee}</span>
                                    <span className="text-text-primary font-black">₹50</span>
                                </div>
                                <div className="pt-3 border-t border-primary/10 flex justify-between font-bold text-lg">
                                    <span className="text-text-primary">{t.total}</span>
                                    <span className="text-primary italic font-black">₹{(turf.price * selectedSlots.length) + 50}</span>
                                </div>
                            </div>
                        )}

                        <button
                            disabled={selectedSlots.length === 0}
                            onClick={handleBook}
                            className="w-full py-5 bg-primary disabled:bg-gray-100 disabled:text-gray-400 hover:bg-primary-dark text-black font-black rounded-3xl transition-all shadow-lg shadow-primary/20 active:scale-[0.98]"
                        >
                            {t.bookButton} {selectedSlots.length > 0 ? `${selectedSlots.length} ${selectedSlots.length > 1 ? t.slots : t.slot}` : t.slot}
                        </button>

                        <p className="mt-4 text-center text-xs text-gray-500 font-bold">
                            {t.slotsHeldMsg}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TurfDetail;
