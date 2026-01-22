import type { FormEvent } from 'react';
import { useState, useEffect } from 'react';
import type { Wish, WishFormData } from '../../types';
import { Modal, Input, Textarea, Button } from '../ui';

interface WishFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: WishFormData) => Promise<boolean>;
  wish?: Wish | null;
  mode: 'add' | 'edit';
}

interface FormErrors {
  title?: string;
  description?: string;
  price?: string;
  imageUrl?: string;
}

export function WishForm({ isOpen, onClose, onSubmit, wish, mode }: WishFormProps) {
  const [formData, setFormData] = useState<WishFormData>({
    title: '',
    description: '',
    price: 0,
    imageUrl: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (wish && mode === 'edit') {
      setFormData({
        title: wish.title,
        description: wish.description,
        price: wish.price,
        imageUrl: wish.imageUrl,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        price: 0,
        imageUrl: '',
      });
    }
    setErrors({});
  }, [wish, mode, isOpen]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length > 500) {
      newErrors.description = 'Description must be less than 500 characters';
    }

    if (formData.price <= 0) {
      newErrors.price = 'Price must be greater than 0';
    } else if (formData.price > 1000000) {
      newErrors.price = 'Price must be less than 1,000,000';
    }

    if (!formData.imageUrl.trim()) {
      newErrors.imageUrl = 'Image URL is required';
    } else {
      try {
        new URL(formData.imageUrl);
      } catch {
        newErrors.imageUrl = 'Please enter a valid URL';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setSubmitting(true);
    const success = await onSubmit(formData);
    setSubmitting(false);

    if (success) {
      onClose();
    }
  };

  const handleChange = (field: keyof WishFormData, value: string | number) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'add' ? 'Add New Wish' : 'Edit Wish'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Title"
          placeholder="e.g., MacBook Pro 16"
          value={formData.title}
          onChange={(e) => handleChange('title', e.target.value)}
          error={errors.title}
        />

        <Textarea
          label="Description"
          placeholder="Describe your wish..."
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          error={errors.description}
          rows={3}
        />

        <Input
          label="Price ($)"
          type="number"
          placeholder="0.00"
          min="0"
          step="0.01"
          value={formData.price || ''}
          onChange={(e) => handleChange('price', parseFloat(e.target.value) || 0)}
          error={errors.price}
        />

        <Input
          label="Image URL"
          placeholder="https://example.com/image.jpg"
          value={formData.imageUrl}
          onChange={(e) => handleChange('imageUrl', e.target.value)}
          error={errors.imageUrl}
        />

        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={submitting}
            className="flex-1"
          >
            {submitting ? 'Saving...' : mode === 'add' ? 'Add Wish' : 'Save Changes'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
