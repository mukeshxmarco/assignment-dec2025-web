import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addCard } from '../services/api';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

const AddCard = () => {
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.cardNumber.length !== 16) {
      setError('Card number must be 16 digits');
      return;
    }

    const month = parseInt(formData.expiryMonth);
    if (month < 1 || month > 12) {
      setError('Expiry month must be between 1 and 12');
      return;
    }

    const year = parseInt(formData.expiryYear);
    const currentYear = new Date().getFullYear();
    if (year < currentYear) {
      setError('Card has expired');
      return;
    }

    setLoading(true);

    try {
      await addCard({
        cardNumber: formData.cardNumber,
        expiryMonth: String(formData.expiryMonth).padStart(2, '0'),
        expiryYear: String(formData.expiryYear),
      });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add card. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Step 3: Add Card</CardTitle>
          <CardDescription>Add your first card to complete setup</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cardNumber">Card Number</Label>
              <Input
                id="cardNumber"
                name="cardNumber"
                type="text"
                placeholder="1234567890123456"
                value={formData.cardNumber}
                onChange={handleChange}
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
                  value={formData.expiryMonth}
                  onChange={handleChange}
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
                  value={formData.expiryYear}
                  onChange={handleChange}
                  min={new Date().getFullYear()}
                  required
                />
              </div>
            </div>

            {error && (
              <div className="text-sm text-red-500 bg-red-50 p-3 rounded-md">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Adding Card...' : 'Add Card & Complete Setup'}
            </Button>

            <div className="text-center">
              <Button
                type="button"
                variant="link"
                onClick={() => navigate('/dashboard')}
                className="text-sm text-slate-600"
              >
                Skip for now
              </Button>
            </div>

            <div className="text-center text-sm text-slate-500">
              Step 3 of 3
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddCard;
