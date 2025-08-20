import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  Search, 
  Filter, 
  BookOpen, 
  Clock, 
  User,
  Heart,
  Share2,
  Bookmark,
  ArrowRight,
  SortAsc,
  SortDesc
} from 'lucide-react';
import { articles, categories } from '../mockData';

const ArticleFeed = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [bookmarkedArticles, setBookmarkedArticles] = useState(new Set());
  const [likedArticles, setLikedArticles] = useState(new Set());
  const [showFilters, setShowFilters] = useState(false);

  // Filter and sort articles
  const filteredAndSortedArticles = useMemo(() => {
    let filtered = articles.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          article.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          article.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !selectedCategory || article.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    // Sort articles
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return new Date(a.publishDate) - new Date(b.publishDate);
        case 'title':
          return a.title.localeCompare(b.title);
        case 'readTime':
          return parseInt(a.readTime) - parseInt(b.readTime);
        case 'newest':
        default:
          return new Date(b.publishDate) - new Date(a.publishDate);
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, sortBy]);

  const toggleBookmark = (articleId) => {
    setBookmarkedArticles(prev => {
      const newSet = new Set(prev);
      if (newSet.has(articleId)) {
        newSet.delete(articleId);
      } else {
        newSet.add(articleId);
      }
      return newSet;
    });
  };

  const toggleLike = (articleId) => {
    setLikedArticles(prev => {
      const newSet = new Set(prev);
      if (newSet.has(articleId)) {
        newSet.delete(articleId);
      } else {
        newSet.add(articleId);
      }
      return newSet;
    });
  };

  const ArticleCard = ({ article }) => (
    <Card className="hover:shadow-xl transition-all duration-300 group overflow-hidden">
      <div className="relative">
        <img 
          src={article.image} 
          alt={article.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4">
          <Badge className="bg-white/90 text-gray-800 hover:bg-white">
            {article.category}
          </Badge>
        </div>
      </div>
      
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-2">
          <User className="w-4 h-4" />
          <span>{article.author}</span>
          <span>•</span>
          <Clock className="w-4 h-4" />
          <span>{article.readTime}</span>
          <span>•</span>
          <span>{new Date(article.publishDate).toLocaleDateString('id-ID')}</span>
        </div>
        
        <CardTitle className="group-hover:text-emerald-600 transition-colors line-clamp-2">
          {article.title}
        </CardTitle>
        
        <CardDescription className="line-clamp-3">
          {article.summary}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4">
          {article.tags.map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleLike(article.id)}
              className={likedArticles.has(article.id) ? "text-red-500 hover:text-red-600" : "text-gray-500 hover:text-red-500"}
            >
              <Heart className={`w-4 h-4 ${likedArticles.has(article.id) ? 'fill-current' : ''}`} />
              <span className="ml-1 text-xs">Suka</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleBookmark(article.id)}
              className={bookmarkedArticles.has(article.id) ? "text-emerald-500 hover:text-emerald-600" : "text-gray-500 hover:text-emerald-500"}
            >
              <Bookmark className={`w-4 h-4 ${bookmarkedArticles.has(article.id) ? 'fill-current' : ''}`} />
              <span className="ml-1 text-xs">Simpan</span>
            </Button>
            
            <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-500">
              <Share2 className="w-4 h-4" />
              <span className="ml-1 text-xs">Bagikan</span>
            </Button>
          </div>
          
          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
            Baca Selengkapnya
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Artikel Islami
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Koleksi artikel tentang ilmu agama, hikmah, dan kajian Islam
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Cari artikel berdasarkan judul, konten, atau kata kunci..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filter Toggle */}
            <Button 
              variant="outline" 
              onClick={() => setShowFilters(!showFilters)}
              className="lg:w-auto"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Kategori
                  </label>
                  <select 
                    value={selectedCategory} 
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="">Semua Kategori</option>
                    {categories.map(category => (
                      <option key={category.id} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Sort Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Urutkan
                  </label>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="newest">Terbaru</option>
                    <option value="oldest">Terlama</option>
                    <option value="title">Judul A-Z</option>
                    <option value="readTime">Waktu Baca</option>
                  </select>
                </div>

                {/* Quick Stats */}
                <div className="flex items-end">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Menampilkan <span className="font-semibold text-emerald-600">{filteredAndSortedArticles.length}</span> dari <span className="font-semibold">{articles.length}</span> artikel
                  </div>
                </div>
              </div>

              {/* Active Filters */}
              {(selectedCategory || searchTerm) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedCategory && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      Kategori: {selectedCategory}
                      <button 
                        onClick={() => setSelectedCategory('')}
                        className="ml-1 text-gray-500 hover:text-gray-700"
                      >
                        ×
                      </button>
                    </Badge>
                  )}
                  {searchTerm && (
                    <Badge variant="secondary" className="flex items-center gap-1">
                      Pencarian: "{searchTerm}"
                      <button 
                        onClick={() => setSearchTerm('')}
                        className="ml-1 text-gray-500 hover:text-gray-700"
                      >
                        ×
                      </button>
                    </Badge>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Articles Grid */}
        {filteredAndSortedArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAndSortedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Tidak Ada Artikel Ditemukan
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Coba ubah kata kunci pencarian atau filter yang dipilih
            </p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
              }}
            >
              Reset Filter
            </Button>
          </div>
        )}

        {/* Load More (if needed) */}
        {filteredAndSortedArticles.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" className="px-8">
              Muat Lebih Banyak Artikel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticleFeed;