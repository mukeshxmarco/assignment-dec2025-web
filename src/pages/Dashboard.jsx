import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getUserCards, addCard } from '../services/api';
import { logoutUser } from '../store/slices/authSlice';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { CreditCard, Plus, LogOut, Eye, EyeOff } from 'lucide-react';

const Dashboard = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [visibleCardNumbers, setVisibleCardNumbers] = useState({});
  const [cardFormData, setCardFormData] = useState({
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
  });
  const [cardError, setCardError] = useState('');
  const [cardLoading, setCardLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    try {
      const response = await getUserCards();
      setCards(response.data.data.cards);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch cards');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  const formatCardNumber = (number) => {
    const str = number.toString();
    return `**** **** **** ${str.slice(-4)}`;
  };

  const formatFullCardNumber = (number) => {
    const str = number.toString();
    return str.match(/.{1,4}/g)?.join(' ') || str;
  };

  const toggleCardNumberVisibility = (cardId) => {
    setVisibleCardNumbers(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const handleCardFormChange = (e) => {
    setCardFormData({ ...cardFormData, [e.target.name]: e.target.value });
    setCardError('');
  };

  const handleAddCard = async (e) => {
    e.preventDefault();
    setCardError('');

    // Validation
    if (cardFormData.cardNumber.length !== 16) {
      setCardError('Card number must be 16 digits');
      return;
    }

    const month = parseInt(cardFormData.expiryMonth);
    if (month < 1 || month > 12) {
      setCardError('Expiry month must be between 1 and 12');
      return;
    }

    const year = parseInt(cardFormData.expiryYear);
    const currentYear = new Date().getFullYear();
    if (year < currentYear) {
      setCardError('Card has expired');
      return;
    }

    setCardLoading(true);

    try {
      await addCard({
        cardNumber: cardFormData.cardNumber,
        expiryMonth: String(cardFormData.expiryMonth).padStart(2, '0'),
        expiryYear: String(cardFormData.expiryYear),
      });
      
      // Reset form and close dialog
      setCardFormData({
        cardNumber: '',
        expiryMonth: '',
        expiryYear: '',
      });
      setIsDialogOpen(false);
      
      // Refresh cards list
      fetchCards();
    } catch (err) {
      setCardError(err.response?.data?.message || 'Failed to add card. Please try again.');
    } finally {
      setCardLoading(false);
    }
  };

  const openAddCardDialog = () => {
    setCardFormData({
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
    });
    setCardError('');
    setIsDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Card Dashboard</h1>
            <p className="text-sm text-slate-600">Welcome, {user?.name || user?.email}</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-slate-900">Your Cards</h2>
          <Button onClick={openAddCardDialog}>
            <Plus className="w-4 h-4 mr-2" />
            Add New Card
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="text-slate-600">Loading your cards...</div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <div className="text-red-500">{error}</div>
          </div>
        ) : cards.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <CreditCard className="w-12 h-12 text-slate-400 mb-4" />
              <CardTitle className="mb-2">No Cards Added</CardTitle>
              <CardDescription className="mb-4">
                Get started by adding your first card
              </CardDescription>
              <Button onClick={openAddCardDialog}>
                <Plus className="w-4 h-4 mr-2" />
                Add Card
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map((card) => (
              <Card key={card._id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CreditCard className="w-8 h-8 text-slate-700" />
                    <div className="text-xs text-slate-500">
                      {String(card.expiryMonth).padStart(2, '0')}/{card.expiryYear}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-lg font-mono font-semibold tracking-wider">
                        {visibleCardNumbers[card._id] 
                          ? formatFullCardNumber(card.cardNumber)
                          : formatCardNumber(card.cardNumber)}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 shrink-0"
                        onClick={() => toggleCardNumberVisibility(card._id)}
                      >
                        {visibleCardNumbers[card._id] ? (
                          <EyeOff className="h-4 w-4 text-slate-600" />
                        ) : (
                          <Eye className="h-4 w-4 text-slate-600" />
                        )}
                      </Button>
                    </div>
                    <div className="text-xs text-slate-500">
                      Added on {new Date(card.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* User Info Card */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-slate-700">Name:</span>
                <p className="text-slate-600">{user?.name || 'N/A'}</p>
              </div>
              <div>
                <span className="font-medium text-slate-700">Email:</span>
                <p className="text-slate-600">{user?.email}</p>
              </div>
              <div>
                <span className="font-medium text-slate-700">Date of Birth:</span>
                <p className="text-slate-600">
                  {user?.dob ? new Date(user.dob).toLocaleDateString() : 'N/A'}
                </p>
              </div>
              <div>
                <span className="font-medium text-slate-700">Verified:</span>
                <p className="text-slate-600">{user?.isVerified ? 'Yes' : 'No'}</p>
              </div>
              <div className="col-span-2">
                <span className="font-medium text-slate-700">Address:</span>
                <p className="text-slate-600">{user?.address || 'N/A'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Add Card Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent onClose={() => setIsDialogOpen(false)}>
          <DialogHeader>
            <DialogTitle>Add New Card</DialogTitle>
            <DialogDescription>Enter your card details below</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddCard} className="space-y-4 p-6 pt-0">
            <div className="space-y-2">
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                name="cardNumber"
                type="text"
                placeholder="1234567890123456"
                value={cardFormData.cardNumber}
                onChange={handleCardFormChange}
                maxLength={16}
                pattern="[0-9]{16}"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiryMonth">Expiry Month</Label>
                <Input
                  id="expiryMonth"
                  name="expiryMonth"
                  type="number"
                  placeholder="MM"
                  value={cardFormData.expiryMonth}
                  onChange={handleCardFormChange}
                  min="1"
                  max="12"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expiryYear">Expiry Year</Label>
                <Input
                  id="expiryYear"
                  name="expiryYear"
                  type="number"
                  placeholder="YYYY"
                  value={cardFormData.expiryYear}
                  onChange={handleCardFormChange}
                  min={new Date().getFullYear()}
                  required
                />
              </div>
            </div>

            {cardError && (
              <div className="text-sm text-red-500 bg-red-50 p-3 rounded-md">
                {cardError}
              </div>
            )}

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1" disabled={cardLoading}>
                {cardLoading ? 'Adding...' : 'Add Card'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
