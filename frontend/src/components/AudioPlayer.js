import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX,
  Repeat,
  Shuffle,
  Download,
  Heart,
  Share2,
  Search,
  Filter,
  Clock,
  Headphones,
  Music,
  ListMusic
} from 'lucide-react';
import { audioContent, categories } from '../mockData';

const AudioPlayer = () => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [likedTracks, setLikedTracks] = useState(new Set());
  const [playlist, setPlaylist] = useState([]);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const audioRef = useRef(null);

  // Initialize playlist
  useEffect(() => {
    setPlaylist(audioContent);
  }, []);

  // Update current time
  useEffect(() => {
    const updateTime = () => {
      if (audioRef.current) {
        setCurrentTime(audioRef.current.currentTime);
        setDuration(audioRef.current.duration || 0);
      }
    };

    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener('timeupdate', updateTime);
      audio.addEventListener('loadedmetadata', updateTime);
      
      return () => {
        audio.removeEventListener('timeupdate', updateTime);
        audio.removeEventListener('loadedmetadata', updateTime);
      };
    }
  }, [currentTrack]);

  // Filter audio content
  const filteredAudio = audioContent.filter(audio => {
    const matchesSearch = audio.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         audio.speaker.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || audio.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const playTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (value) => {
    const seekTime = (value[0] / 100) * duration;
    if (audioRef.current) {
      audioRef.current.currentTime = seekTime;
    }
    setCurrentTime(seekTime);
  };

  const handleVolumeChange = (value) => {
    const newVolume = value[0] / 100;
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const toggleLike = (trackId) => {
    setLikedTracks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(trackId)) {
        newSet.delete(trackId);
      } else {
        newSet.add(trackId);
      }
      return newSet;
    });
  };

  const TrackCard = ({ track, isCurrentTrack }) => (
    <Card className={`hover:shadow-lg transition-all duration-300 ${isCurrentTrack ? 'ring-2 ring-emerald-500 bg-emerald-50 dark:bg-emerald-950' : ''}`}>
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="relative flex-shrink-0">
            <img 
              src={track.coverImage} 
              alt={track.title}
              className="w-20 h-20 rounded-lg object-cover"
            />
            <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => playTrack(track)}
                className="text-white hover:text-emerald-400"
              >
                <Play className="w-6 h-6" />
              </Button>
            </div>
            {isCurrentTrack && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <Badge variant="secondary" className="mb-2 text-xs">{track.category}</Badge>
            <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 text-sm mb-1">
              {track.title}
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
              {track.speaker}
            </p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {track.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Download className="w-3 h-3" />
                  {track.downloads}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleLike(track.id)}
                  className={likedTracks.has(track.id) ? "text-red-500 hover:text-red-600" : "text-gray-500 hover:text-red-500"}
                >
                  <Heart className={`w-3 h-3 ${likedTracks.has(track.id) ? 'fill-current' : ''}`} />
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-500">
                  <Share2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-32">
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={currentTrack?.audioUrl}
        onEnded={() => setIsPlaying(false)}
        volume={volume}
        muted={isMuted}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Audio & Podcast Islami
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Koleksi podcast, kajian, dan audiobook tentang Islam
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Cari audio berdasarkan judul atau pembicara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex gap-2">
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="">Semua Kategori</option>
                {categories.map(category => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
              
              <Button 
                variant="outline"
                onClick={() => setShowPlaylist(!showPlaylist)}
                className="flex items-center gap-2"
              >
                <ListMusic className="w-4 h-4" />
                Playlist
              </Button>
            </div>
          </div>
        </div>

        {/* Audio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAudio.map((track) => (
            <TrackCard 
              key={track.id} 
              track={track} 
              isCurrentTrack={currentTrack?.id === track.id}
            />
          ))}
        </div>

        {/* No Results */}
        {filteredAudio.length === 0 && (
          <div className="text-center py-12">
            <Headphones className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Tidak Ada Audio Ditemukan
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Coba ubah kata kunci pencarian atau filter yang dipilih
            </p>
          </div>
        )}
      </div>

      {/* Fixed Audio Player */}
      {currentTrack && (
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 shadow-lg">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4">
              {/* Track Info */}
              <div className="flex items-center gap-3 flex-shrink-0">
                <img 
                  src={currentTrack.coverImage} 
                  alt={currentTrack.title}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="min-w-0">
                  <h4 className="font-medium text-gray-900 dark:text-white text-sm line-clamp-1">
                    {currentTrack.title}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1">
                    {currentTrack.speaker}
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button variant="ghost" size="sm" onClick={() => setIsShuffle(!isShuffle)}>
                  <Shuffle className={`w-4 h-4 ${isShuffle ? 'text-emerald-600' : 'text-gray-500'}`} />
                </Button>
                <Button variant="ghost" size="sm">
                  <SkipBack className="w-4 h-4" />
                </Button>
                <Button onClick={togglePlay} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                <Button variant="ghost" size="sm">
                  <SkipForward className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setIsRepeat(!isRepeat)}>
                  <Repeat className={`w-4 h-4 ${isRepeat ? 'text-emerald-600' : 'text-gray-500'}`} />
                </Button>
              </div>

              {/* Progress */}
              <div className="flex-1 flex items-center gap-2">
                <span className="text-xs text-gray-500 w-10 text-right">
                  {formatTime(currentTime)}
                </span>
                <Slider
                  value={[duration ? (currentTime / duration) * 100 : 0]}
                  max={100}
                  step={1}
                  onValueChange={handleSeek}
                  className="flex-1"
                />
                <span className="text-xs text-gray-500 w-10">
                  {formatTime(duration)}
                </span>
              </div>

              {/* Volume */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Button variant="ghost" size="sm" onClick={toggleMute}>
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </Button>
                <Slider
                  value={[volume * 100]}
                  max={100}
                  step={1}
                  onValueChange={handleVolumeChange}
                  className="w-20"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AudioPlayer;