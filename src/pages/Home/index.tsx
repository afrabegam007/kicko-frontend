import React from 'react';
import { Search, MapPin, ArrowRight } from 'lucide-react';
import TurfCard from '../../components/TurfCard';
import AdBanner from '../../components/ads/AdBanner';
import AdCard from '../../components/ads/AdCard';
import AdFooter from '../../components/ads/AdFooter';
import { useTranslation } from '../../hooks/useTranslation';

const MOCK_TURFS = [
    {
        id: '1',
        name: 'Green Field Arena',
        location: 'Sector 62, Noida',
        price: 1200,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1529900948633-14664539659a?w=800&auto=format&fit=crop',
        available: true
    },
    {
        id: '2',
        name: 'Strike Zone Turf',
        location: 'Andheri West, Mumbai',
        price: 1500,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&auto=format&fit=crop',
        available: true
    },
    {
        id: '3',
        name: 'The Goal Post',
        location: 'Koramangala, Bangalore',
        price: 1000,
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1560272564-c83d66b1ad12?w=800&auto=format&fit=crop',
        available: false
    },
    {
        id: '4',
        name: 'Kickoff Arena',
        location: 'Gachibowli, Hyderabad',
        price: 1300,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&auto=format&fit=crop',
        available: true
    },
    {
        id: '5',
        name: 'Elite Sports Turf',
        location: 'OMR, Chennai',
        price: 1100,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=800&auto=format&fit=crop',
        available: true
    },
    {
        id: '6',
        name: 'Arena 7 Sports',
        location: 'Gurgaon Phase 3',
        price: 1800,
        rating: 5.0,
        image: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=800&auto=format&fit=crop',
        available: true
    }
];

const TAMIL_NADU_CITIES = [
    "Chennai", "Coimbatore", "Madurai", "Salem", "Tiruchirappalli",
    "Tirunelveli", "Erode", "Vellore", "Thoothukudi", "Dindigul",
    "Karur", "Namakkal", "Kanchipuram", "Cuddalore", "Thanjavur",
    "Sivakasi", "Hosur", "Nagercoil", "Karaikudi", "Tenkasi"
];

const Home: React.FC = () => {
    const t = useTranslation();
    const [selectedLocation, setSelectedLocation] = React.useState('');
    const [isDetecting, setIsDetecting] = React.useState(false);

    const handleLocationChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        
        if (value === 'use-location') {
            if (!navigator.geolocation) {
                alert(t.geoNotSupported);
                setSelectedLocation('');
                return;
            }

            setIsDetecting(true);
            navigator.geolocation.getCurrentPosition(
                async (position) => {
                    try {
                        const { latitude, longitude } = position.coords;
                        const response = await fetch(
                            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`
                        );
                        const data = await response.json();
                        const city = data.address.city || data.address.town || data.address.village || data.address.state_district;
                        
                        if (city) {
                            setSelectedLocation(city);
                        } else {
                            alert(t.unableToDetectCity);
                            setSelectedLocation('');
                        }
                    } catch (error) {
                        console.error("Error fetching location:", error);
                        alert(t.unableToDetectLocation);
                        setSelectedLocation('');
                    } finally {
                        setIsDetecting(false);
                    }
                },
                (error) => {
                    console.error("Geolocation error:", error);
                    alert(t.unableToDetectLocation);
                    setSelectedLocation('');
                    setIsDetecting(false);
                }
            );
        } else {
            setSelectedLocation(value);
        }
    };

    return (
        <div className="pb-20">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1529900948633-14664539659a?w=1600&auto=format&fit=crop"
                        className="w-full h-full object-cover scale-105 animate-pulse-slow"
                        alt="Hero Background"
                    />
                </div>

                <div className="relative z-20 max-w-7xl mx-auto px-4 text-center">
                    <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-text-heading mb-6 animate-fade-in-up">
                        <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
                        <span className="text-sm font-bold tracking-widest uppercase italic">{t.liveBooking}</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter italic animate-fade-in-up delay-100 text-text-heading">
                        {t.heroTitleStart}<span className="text-primary italic">{t.heroTitleHighlight}</span>{t.heroTitleEnd}
                    </h1>

                    <p className="text-xl text-text-secondary max-w-2xl mx-auto mb-10 animate-fade-in-up delay-200 font-bold">
                        {t.heroSubtitle}
                    </p>

                    {/* Search Card */}
                    <div className="max-w-4xl mx-auto bg-white p-3 rounded-[16px] shadow-[0_10px_25px_rgba(0,0,0,0.08)] animate-fade-in-up delay-300 border border-gray-100">
                        <div className="flex flex-col md:flex-row items-center gap-3">
                            <div className="flex-1 flex items-center px-6 py-4 bg-white rounded-3xl border border-gray-100 group focus-within:border-primary transition-colors shadow-sm">
                                <Search size={20} className="text-text-label group-focus-within:text-primary transition-colors" />
                                <input
                                    type="text"
                                    placeholder={t.searchPlaceholder}
                                    className="bg-transparent border-none outline-none w-full ml-3 text-text-primary placeholder-text-secondary font-medium"
                                />
                            </div>

                            <div className="flex-1 flex items-center px-6 py-4 bg-white rounded-3xl border border-gray-100 group focus-within:border-primary transition-colors shadow-sm">
                                <MapPin size={20} className="text-text-label group-focus-within:text-primary transition-colors" />
                                <select 
                                    value={isDetecting ? 'use-location' : selectedLocation}
                                    onChange={handleLocationChange}
                                    className="bg-transparent border-none outline-none w-full ml-3 text-text-primary appearance-none cursor-pointer font-medium"
                                >
                                    <option value="" className="bg-white">{t.selectLocation}</option>
                                    <option value="use-location" className="bg-white">
                                        {isDetecting ? t.detecting : t.useCurrentLocation}
                                    </option>
                                    {TAMIL_NADU_CITIES.map(city => (
                                        <option key={city} value={city.toLowerCase()} className="bg-white">
                                            {city}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <button className="w-full md:w-auto px-10 py-4 bg-primary hover:bg-primary-dark text-text-primary font-black rounded-3xl transition-all flex items-center justify-center group active:scale-95 shadow-lg shadow-primary/20">
                                {t.findTurf}
                                <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
                            </button>
                        </div>
                    </div>

                    {/* Ad Placement 1 */}
                    <AdBanner className="mt-12 animate-fade-in-up delay-400" />
                </div>
            </section>

            {/* Turf Grid Section */}
            <section className="max-w-7xl mx-auto px-4 mt-[-100px] relative z-30">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h2 className="text-3xl font-black italic tracking-tighter text-text-heading">{t.popularTurfsStart}<span className="text-primary">{t.popularTurfsHighlight}</span></h2>
                        <p className="text-text-secondary mt-1 font-bold">{t.popularSubtitle}</p>
                    </div>
                    <button className="text-primary font-bold flex items-center hover:underline group">
                        {t.viewAll}
                        <ArrowRight size={18} className="ml-1 transition-transform group-hover:translate-x-1" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {MOCK_TURFS.slice(0, 3).map((turf) => (
                        <TurfCard key={turf.id} {...turf} />
                    ))}
                    
                    {/* Ad Placement 2 - Mid Content (After 3rd card) */}
                    <div className="col-span-1 md:col-span-2 lg:col-span-3 py-4">
                        <AdCard className="animate-fade-in" />
                    </div>

                    {MOCK_TURFS.slice(3).map((turf) => (
                        <TurfCard key={turf.id} {...turf} />
                    ))}
                </div>
            </section>

            {/* Ad Placement 3 - Bottom Page */}
            <section className="max-w-7xl mx-auto px-4 mt-20">
                <AdFooter className="animate-fade-in" />
            </section>
        </div>
    );
};

export default Home;
