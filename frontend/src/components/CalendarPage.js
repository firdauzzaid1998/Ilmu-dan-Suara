import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight,
  Clock,
  Moon,
  Sun,
  MapPin,
  Bell,
  Star,
  Bookmark
} from 'lucide-react';
import { hijriCalendarEvents } from '../mockData';

const CalendarPage = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [viewMode, setViewMode] = useState('month'); // month, week, day
  const [showPrayerTimes, setShowPrayerTimes] = useState(true);

  // Mock Hijri date conversion (simplified)
  const getHijriDate = (gregorianDate) => {
    const hijriYear = 1445;
    const hijriMonth = 7;
    const hijriDay = Math.floor(Math.random() * 29) + 1;
    return { year: hijriYear, month: hijriMonth, day: hijriDay };
  };

  // Mock prayer times
  const prayerTimes = {
    fajr: "04:45",
    sunrise: "06:10",
    dhuhr: "12:15",
    asr: "15:30",
    maghrib: "18:45",
    isha: "20:00"
  };

  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const hijriMonthNames = [
    'Muharram', 'Safar', 'Rabi\'ul Awwal', 'Rabi\'ul Akhir', 
    'Jumadal Awwal', 'Jumadal Akhir', 'Rajab', 'Sya\'ban',
    'Ramadan', 'Syawwal', 'Dzulqaidah', 'Dzulhijjah'
  ];

  const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  // Generate calendar days
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const currentDay = new Date(startDate);
    
    for (let i = 0; i < 42; i++) {
      days.push(new Date(currentDay));
      currentDay.setDate(currentDay.getDate() + 1);
    }
    
    return days;
  }, [currentDate]);

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isCurrentMonth = (date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  const hasEvent = (date) => {
    return hijriCalendarEvents.some(event => {
      const eventDate = new Date(event.date);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  const getEventsForDate = (date) => {
    return hijriCalendarEvents.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  const CalendarDay = ({ date, onClick }) => {
    const events = getEventsForDate(date);
    const hijriDate = getHijriDate(date);
    
    return (
      <div
        className={`
          min-h-[80px] p-2 border border-gray-200 dark:border-gray-700 cursor-pointer
          transition-all duration-200 hover:bg-gray-50 dark:hover:bg-gray-800
          ${isCurrentMonth(date) ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800 text-gray-400'}
          ${isToday(date) ? 'ring-2 ring-emerald-500 bg-emerald-50 dark:bg-emerald-950' : ''}
          ${selectedDate?.toDateString() === date.toDateString() ? 'ring-2 ring-blue-500' : ''}
        `}
        onClick={() => onClick(date)}
      >
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className={`text-sm font-semibold ${isToday(date) ? 'text-emerald-600' : ''}`}>
              {date.getDate()}
            </span>
            {hasEvent(date) && (
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
            )}
          </div>
          
          <div className="text-xs text-gray-500 dark:text-gray-400">
            {hijriDate.day} {hijriMonthNames[hijriDate.month - 1]?.substr(0, 3)}
          </div>
          
          {events.map((event, index) => (
            <div key={index} className="text-xs bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 px-1 py-0.5 rounded truncate">
              {event.title}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Kalender Hijriah
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Kalender Islam dengan jadwal sholat dan peringatan hari-hari penting
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Calendar */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">
                      {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </CardTitle>
                    <CardDescription>
                      {hijriMonthNames[getHijriDate(currentDate).month - 1]} {getHijriDate(currentDate).year} H
                    </CardDescription>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => navigateMonth(-1)}>
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setCurrentDate(new Date())}
                    >
                      Hari Ini
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => navigateMonth(1)}>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                {/* Day Headers */}
                <div className="grid grid-cols-7 mb-2">
                  {dayNames.map((day) => (
                    <div key={day} className="p-2 text-center text-sm font-semibold text-gray-600 dark:text-gray-400">
                      {day}
                    </div>
                  ))}
                </div>
                
                {/* Calendar Grid */}
                <div className="grid grid-cols-7">
                  {calendarDays.map((date, index) => (
                    <CalendarDay 
                      key={index} 
                      date={date} 
                      onClick={setSelectedDate}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Selected Date Events */}
            {selectedDate && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5" />
                    {selectedDate.toLocaleDateString('id-ID', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {getEventsForDate(selectedDate).length > 0 ? (
                    <div className="space-y-3">
                      {getEventsForDate(selectedDate).map((event, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-emerald-50 dark:bg-emerald-950 rounded-lg">
                          <div className="w-3 h-3 bg-emerald-500 rounded-full mt-2"></div>
                          <div>
                            <h4 className="font-semibold text-emerald-800 dark:text-emerald-200">
                              {event.title}
                            </h4>
                            <p className="text-sm text-emerald-700 dark:text-emerald-300">
                              {event.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                      Tidak ada acara pada tanggal ini
                    </p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Prayer Times */}
            {showPrayerTimes && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Jadwal Sholat
                  </CardTitle>
                  <CardDescription>
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Jakarta, Indonesia
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(prayerTimes).map(([prayer, time]) => (
                      <div key={prayer} className="flex items-center justify-between">
                        <span className="font-medium capitalize text-gray-700 dark:text-gray-300">
                          {prayer === 'fajr' ? 'Subuh' : 
                           prayer === 'sunrise' ? 'Syuruq' :
                           prayer === 'dhuhr' ? 'Dzuhur' :
                           prayer === 'asr' ? 'Ashar' :
                           prayer === 'maghrib' ? 'Maghrib' : 'Isya'}
                        </span>
                        <span className="font-bold text-emerald-600">{time}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="outline" size="sm" className="w-full mt-4">
                    <Bell className="w-4 h-4 mr-2" />
                    Atur Notifikasi
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5" />
                  Acara Mendatang
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {hijriCalendarEvents.slice(0, 3).map((event, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full mt-2"></div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm text-gray-900 dark:text-white line-clamp-2">
                          {event.title}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          {new Date(event.date).toLocaleDateString('id-ID')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Button variant="outline" size="sm" className="w-full mt-4">
                  Lihat Semua Acara
                </Button>
              </CardContent>
            </Card>

            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Info Hari Ini</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Hijriah:</span>
                    <span className="font-medium">{getHijriDate(new Date()).day} {hijriMonthNames[getHijriDate(new Date()).month - 1]} {getHijriDate(new Date()).year} H</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Masehi:</span>
                    <span className="font-medium">{new Date().toLocaleDateString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Hari:</span>
                    <span className="font-medium">{dayNames[new Date().getDay()]}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;