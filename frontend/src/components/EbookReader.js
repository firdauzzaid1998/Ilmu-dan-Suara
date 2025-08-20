import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  Search, 
  Filter, 
  Book, 
  Download,
  Heart,
  Share2,
  Eye,
  FileText,
  BookOpen,
  Library
} from 'lucide-react';
import { ebooks, categories } from '../mockData';

const EbookReader = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [likedBooks, setLikedBooks] = useState(new Set());

  // Filter eBooks
  const filteredEbooks = ebooks.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleLike = (bookId) => {
    setLikedBooks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(bookId)) {
        newSet.delete(bookId);
      } else {
        newSet.add(bookId);
      }
      return newSet;
    });
  };

  const EbookCard = ({ book }) => (
    <Card className="hover:shadow-xl transition-all duration-300 group">
      <div className="relative">
        <img 
          src={book.coverImage} 
          alt={book.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4">
          <Badge className="bg-white/90 text-gray-800 hover:bg-white">
            {book.fileType}
          </Badge>
        </div>
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-white/90 text-gray-800">
            {book.category}
          </Badge>
        </div>
      </div>
      
      <CardHeader className="pb-2">
        <CardTitle className="group-hover:text-emerald-600 transition-colors line-clamp-2">
          {book.title}
        </CardTitle>
        
        <CardDescription className="line-clamp-2">
          Oleh: {book.author}
        </CardDescription>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">
          {book.description}
        </p>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
          <span className="flex items-center gap-1">
            <FileText className="w-4 h-4" />
            {book.pages} halaman
          </span>
          <span className="flex items-center gap-1">
            <Download className="w-4 h-4" />
            {book.downloads}
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => toggleLike(book.id)}
              className={likedBooks.has(book.id) ? "text-red-500 hover:text-red-600" : "text-gray-500 hover:text-red-500"}
            >
              <Heart className={`w-4 h-4 ${likedBooks.has(book.id) ? 'fill-current' : ''}`} />
            </Button>
            
            <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-500">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setSelectedBook(book)}
            >
              <Eye className="w-4 h-4 mr-1" />
              Preview
            </Button>
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
              <Download className="w-4 h-4 mr-1" />
              Download
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  // Simple eBook reader modal/preview
  if (selectedBook) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {selectedBook.title}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Oleh: {selectedBook.author}
                </p>
              </div>
              <Button variant="outline" onClick={() => setSelectedBook(null)}>
                Tutup
              </Button>
            </div>
            
            {/* Mock eBook content */}
            <div className="prose prose-gray dark:prose-invert max-w-none">
              <h2>Bab 1: Pendahuluan</h2>
              <p className="text-justify leading-relaxed">
                Bismillahirrahmanirrahim. Segala puji bagi Allah, Rabb semesta alam. 
                Shalawat dan salam semoga tercurah kepada Nabi Muhammad SAW, keluarga, 
                dan para sahabatnya.
              </p>
              <p className="text-justify leading-relaxed">
                Buku ini disusun dengan tujuan memberikan pemahaman yang komprehensif 
                tentang ajaran Islam dalam kehidupan sehari-hari. Setiap muslim hendaknya 
                memahami dasar-dasar agamanya dengan baik agar dapat menjalani kehidupan 
                sesuai dengan petunjuk Allah SWT dan Rasul-Nya.
              </p>
              <h3>Pentingnya Ilmu dalam Islam</h3>
              <p className="text-justify leading-relaxed">
                Islam sangat menganjurkan umatnya untuk menuntut ilmu. Rasulullah SAW bersabda: 
                "Menuntut ilmu adalah kewajiban bagi setiap muslim dan muslimah." 
                Hadits ini menunjukkan betapa pentingnya ilmu dalam kehidupan seorang muslim.
              </p>
              <blockquote className="border-l-4 border-emerald-500 pl-4 italic text-gray-700 dark:text-gray-300">
                "Dan katakanlah: 'Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan.'" 
                (QS. Taha: 114)
              </blockquote>
              <p className="text-justify leading-relaxed">
                Ayat di atas menunjukkan bahwa seorang muslim hendaknya senantiasa memohon 
                kepada Allah SWT agar ditambahkan ilmu pengetahuan. Ilmu yang bermanfaat 
                akan menjadi bekal yang sangat berharga baik di dunia maupun di akhirat.
              </p>
            </div>
            
            {/* Reader controls */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <Button variant="outline">
                Halaman Sebelumnya
              </Button>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Halaman 1 dari {selectedBook.pages}
              </span>
              <Button variant="outline">
                Halaman Selanjutnya
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Perpustakaan Digital
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Koleksi e-book dan buku digital tentang Islam
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Cari buku berdasarkan judul atau pengarang..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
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
          </div>
          
          <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            Menampilkan <span className="font-semibold text-emerald-600">{filteredEbooks.length}</span> dari <span className="font-semibold">{ebooks.length}</span> buku
          </div>
        </div>

        {/* eBooks Grid */}
        {filteredEbooks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredEbooks.map((book) => (
              <EbookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Library className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Tidak Ada Buku Ditemukan
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Coba ubah kata kunci pencarian atau filter yang dipilih
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EbookReader;