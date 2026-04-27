import { useState } from 'react';
import { X, Star } from 'lucide-react';

interface AddReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (review: any) => void;
  categories: string[];
}

export const AddReviewModal = ({ isOpen, onClose, onSubmit, categories }: AddReviewModalProps) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0] || '');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !text) return;

    const newReview = {
      id: `new-rev-${Date.now()}`,
      user: name,
      rating,
      text,
      issueCategory: category,
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    };

    onSubmit(newReview);
    setName('');
    setRating(5);
    setText('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#1E1E1E] rounded-3xl w-full max-w-md border border-gray-800 shadow-2xl relative overflow-hidden">
        
        <div className="flex justify-between items-center p-6 border-b border-gray-800/50">
          <h2 className="text-xl font-bold text-white">Add New Review</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-white hover:bg-gray-800 p-2 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
          
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">User Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe"
              className="bg-[#121212] border border-gray-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-all"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-[#121212] border border-gray-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-all appearance-none"
              required
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Star Rating</label>
            <div className="flex items-center gap-2 bg-[#121212] border border-gray-800 rounded-xl px-4 py-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="focus:outline-none transition-transform hover:scale-110"
                >
                  <Star 
                    size={24} 
                    className={star <= rating ? "text-orange-500 fill-orange-500" : "text-gray-700 fill-gray-700"} 
                  />
                </button>
              ))}
              <span className="ml-auto text-white font-bold">{rating}.0</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Review Description</label>
            <textarea 
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Detailed feedback..."
              className="bg-[#121212] border border-gray-800 text-white rounded-xl px-4 py-3 h-24 resize-none focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-all"
              required
            />
          </div>

          <button 
            type="submit"
            className="mt-4 w-full bg-lime-400 hover:bg-lime-500 text-black font-bold py-3.5 rounded-xl transition-colors active:scale-[0.98]"
          >
            Submit Review
          </button>

        </form>
      </div>
    </div>
  );
};
