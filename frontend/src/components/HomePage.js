import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  BookOpen, 
  Headphones, 
  Calendar, 
  MessageSquare, 
  Download,
  TrendingUp,
  Users,
  Clock,
  ArrowRight
} from 'lucide-react';
import { newsData, articles, audioContent, categories } from '../mockData';

const HomePage = () => {
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());

  // News ticker animation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNewsIndex((prev) => (prev + 1) % newsData.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Clock update
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatHijriDate = () => {
    // Simplified Hijri date (would need proper calculation)
    return "15 Jumadal Akhir 1445 H";
  };

  const StatCard = ({ icon: Icon, title, value, description, color = "emerald" }) => (
    <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-emerald-500">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{title}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{description}</p>
          </div>
          <div className={`p-3 rounded-lg bg-${color}-100 dark:bg-${color}-900`}>
            <Icon className={`w-6 h-6 text-${color}-600 dark:text-${color}-400`} />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* News Ticker */}
      <div className="bg-emerald-600 dark:bg-emerald-700 text-white py-2 overflow-hidden">
        <div className="flex items-center">
          <div className="bg-emerald-700 dark:bg-emerald-800 px-4 py-1 text-sm font-semibold">
            BERITA TERKINI
          </div>
          <div className="flex-1 px-4">
            <div className="animate-pulse">
              <p className="text-sm">{newsData[currentNewsIndex]?.text}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="mb-6">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Ilmu & Suara
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Platform terpadu untuk mempelajari Islam melalui artikel, audio, e-book, dan diskusi interaktif
            </p>
          </div>
          
          {/* Date & Time Display */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Card className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-600" />
                <div className="text-sm">
                  <div className="font-semibold">{currentTime.toLocaleTimeString('id-ID')}</div>
                  <div className="text-gray-500 dark:text-gray-400">{currentTime.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-600" />
                <div className="text-sm">
                  <div className="font-semibold">{formatHijriDate()}</div>
                  <div className="text-gray-500 dark:text-gray-400">Kalender Hijriah</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <Button asChild className="h-auto p-6 bg-emerald-600 hover:bg-emerald-700 text-white">
              <a href="/articles" className="flex flex-col items-center gap-2">
                <BookOpen className="w-8 h-8" />
                <span className="font-medium">Baca Artikel</span>
              </a>
            </Button>
            <Button asChild variant="outline" className="h-auto p-6 border-emerald-200 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-950">
              <a href="/audio" className="flex flex-col items-center gap-2">
                <Headphones className="w-8 h-8" />
                <span className="font-medium">Dengar Audio</span>
              </a>
            </Button>
            <Button asChild variant="outline" className="h-auto p-6 border-emerald-200 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-950">
              <a href="/qna" className="flex flex-col items-center gap-2">
                <MessageSquare className="w-8 h-8" />
                <span className="font-medium">Tanya Jawab</span>
              </a>
            </Button>
            <Button asChild variant="outline" className="h-auto p-6 border-emerald-200 hover:bg-emerald-50 dark:border-emerald-800 dark:hover:bg-emerald-950">
              <a href="/calendar" className="flex flex-col items-center gap-2">
                <Calendar className="w-8 h-8" />
                <span className="font-medium">Kalender Hijri</span>
              </a>
            </Button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard 
            icon={BookOpen}
            title="Total Artikel"
            value="1,234"
            description="Artikel tersedia"
          />
          <StatCard 
            icon={Headphones}
            title="Audio Content"
            value="567"
            description="Podcast & audiobook"
          />
          <StatCard 
            icon={Users}
            title="Anggota Aktif"
            value="12,890"
            description="Pengguna terdaftar"
          />
        </div>

        {/* Categories */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Kategori Populer</h2>
            <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700">
              Lihat Semua <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {categories.map((category) => (
              <Card key={category.id} className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <CardContent className="p-4 text-center">
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-lg bg-${category.color}-100 dark:bg-${category.color}-900 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <div className={`w-6 h-6 text-${category.color}-600 dark:text-${category.color}-400`}>
                      <BookOpen />
                    </div>
                  </div>
                  <h3 className="font-medium text-gray-900 dark:text-white text-sm">{category.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Latest Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Latest Articles */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Artikel Terbaru</h2>
              <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700" asChild>
                <a href="/articles">Lihat Semua <ArrowRight className="w-4 h-4 ml-1" /></a>
              </Button>
            </div>
            <div className="space-y-4">
              {articles.slice(0, 3).map((article) => (
                <Card key={article.id} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <img 
                        src={article.image} 
                        alt={article.title}
                        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <Badge variant="secondary" className="mb-2">{article.category}</Badge>
                        <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 text-sm mb-1">
                          {article.title}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                          {article.author} • {article.readTime}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Latest Audio */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Audio Terbaru</h2>
              <Button variant="ghost" className="text-emerald-600 hover:text-emerald-700" asChild>
                <a href="/audio">Lihat Semua <ArrowRight className="w-4 h-4 ml-1" /></a>
              </Button>
            </div>
            <div className="space-y-4">
              {audioContent.slice(0, 3).map((audio) => (
                <Card key={audio.id} className="hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <img 
                        src={audio.coverImage} 
                        alt={audio.title}
                        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <Badge variant="secondary" className="mb-2">{audio.category}</Badge>
                        <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 text-sm mb-1">
                          {audio.title}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                          {audio.speaker} • {audio.duration}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Download className="w-3 h-3" />
                          <span>{audio.downloads} downloads</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;