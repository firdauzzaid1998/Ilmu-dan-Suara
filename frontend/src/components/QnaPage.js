import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  Search, 
  Filter, 
  MessageSquare, 
  ThumbsUp,
  ThumbsDown,
  Bookmark,
  Share2,
  User,
  Clock,
  Eye,
  CheckCircle,
  Plus,
  Send
} from 'lucide-react';
import { qnaData, categories } from '../mockData';

const QnaPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showNewQuestion, setShowNewQuestion] = useState(false);
  const [newQuestion, setNewQuestion] = useState({ question: '', category: '', details: '' });
  const [likedAnswers, setLikedAnswers] = useState(new Set());
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState(new Set());

  // Filter Q&A
  const filteredQna = qnaData.filter(qna => {
    const matchesSearch = qna.question.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || qna.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleLikeAnswer = (answerId) => {
    setLikedAnswers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(answerId)) {
        newSet.delete(answerId);
      } else {
        newSet.add(answerId);
      }
      return newSet;
    });
  };

  const toggleBookmark = (questionId) => {
    setBookmarkedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const handleSubmitQuestion = () => {
    if (!newQuestion.question.trim()) return;
    
    // Mock submission
    alert('Pertanyaan berhasil dikirim! Tim ulama akan segera menjawab.');
    setNewQuestion({ question: '', category: '', details: '' });
    setShowNewQuestion(false);
  };

  const QuestionCard = ({ qna }) => (
    <Card className="hover:shadow-lg transition-all duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">{qna.category}</Badge>
              {qna.bookmarked && (
                <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                  <Bookmark className="w-3 h-3 mr-1 fill-current" />
                  Tersimpan
                </Badge>
              )}
            </div>
            
            <CardTitle className="text-lg mb-2 text-gray-900 dark:text-white line-clamp-2">
              {qna.question}
            </CardTitle>
            
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {qna.asker}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {new Date(qna.askDate).toLocaleDateString('id-ID')}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {qna.views} views
              </span>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => toggleBookmark(qna.id)}
            className={bookmarkedQuestions.has(qna.id) ? "text-emerald-500" : "text-gray-500"}
          >
            <Bookmark className={`w-4 h-4 ${bookmarkedQuestions.has(qna.id) ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          <div className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-semibold">{qna.answers.length}</span> jawaban tersedia
          </div>
          
          {/* Show answers */}
          {qna.answers.map((answer) => (
            <div key={answer.id} className="border-l-4 border-emerald-200 dark:border-emerald-800 pl-4 bg-emerald-50 dark:bg-emerald-950 rounded-r-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4 text-emerald-600" />
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {answer.answerer}
                    </span>
                  </div>
                  {answer.verified && (
                    <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                      <CheckCircle className="w-3 h-3 mr-1 fill-current" />
                      Terverifikasi
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-gray-500">
                  {new Date(answer.answerDate).toLocaleDateString('id-ID')}
                </span>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-3">
                {answer.content}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleLikeAnswer(answer.id)}
                    className={likedAnswers.has(answer.id) ? "text-emerald-600" : "text-gray-500"}
                  >
                    <ThumbsUp className={`w-4 h-4 mr-1 ${likedAnswers.has(answer.id) ? 'fill-current' : ''}`} />
                    <span className="text-xs">{answer.votes + (likedAnswers.has(answer.id) ? 1 : 0)}</span>
                  </Button>
                  
                  <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-500">
                    <Share2 className="w-4 h-4 mr-1" />
                    <span className="text-xs">Bagikan</span>
                  </Button>
                </div>
              </div>
            </div>
          ))}
          
          <Button variant="outline" size="sm" className="w-full mt-3">
            <MessageSquare className="w-4 h-4 mr-1" />
            Tambah Jawaban
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Tanya Jawab Islam
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Platform diskusi dan konsultasi agama dengan para ulama
              </p>
            </div>
            
            <Button 
              onClick={() => setShowNewQuestion(!showNewQuestion)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajukan Pertanyaan
            </Button>
          </div>
        </div>

        {/* New Question Form */}
        {showNewQuestion && (
          <Card className="mb-8 border-emerald-200 dark:border-emerald-800">
            <CardHeader>
              <CardTitle className="text-emerald-700 dark:text-emerald-400">
                Ajukan Pertanyaan Baru
              </CardTitle>
              <CardDescription>
                Tuliskan pertanyaan Anda dengan jelas dan detail
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Kategori
                  </label>
                  <select 
                    value={newQuestion.category} 
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="">Pilih Kategori</option>
                    {categories.map(category => (
                      <option key={category.id} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Pertanyaan
                  </label>
                  <Input
                    type="text"
                    placeholder="Tulis pertanyaan Anda di sini..."
                    value={newQuestion.question}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, question: e.target.value }))}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Detail Tambahan (Opsional)
                  </label>
                  <Textarea
                    placeholder="Berikan konteks atau detail tambahan untuk pertanyaan Anda..."
                    rows={3}
                    value={newQuestion.details}
                    onChange={(e) => setNewQuestion(prev => ({ ...prev, details: e.target.value }))}
                  />
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={handleSubmitQuestion}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Kirim Pertanyaan
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setShowNewQuestion(false)}
                  >
                    Batal
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Cari pertanyaan..."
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
            Menampilkan <span className="font-semibold text-emerald-600">{filteredQna.length}</span> pertanyaan
          </div>
        </div>

        {/* Q&A List */}
        {filteredQna.length > 0 ? (
          <div className="space-y-6">
            {filteredQna.map((qna) => (
              <QuestionCard key={qna.id} qna={qna} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Tidak Ada Pertanyaan Ditemukan
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Coba ubah kata kunci pencarian atau filter yang dipilih
            </p>
            <Button 
              onClick={() => setShowNewQuestion(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajukan Pertanyaan Pertama
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QnaPage;