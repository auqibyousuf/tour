import mongoose, { Document, Schema } from 'mongoose'

export interface IHotel extends Document {
  _id: string
  name: string
  description: string
  address: {
    street: string
    city: string
    state: string
    country: string
    zipCode: string
    coordinates: {
      latitude: number
      longitude: number
    }
  }
  images: string[]
  amenities: string[]
  starRating: number
  pricePerNight: number
  currency: string
  availability: {
    checkIn: Date
    checkOut: Date
    isAvailable: boolean
  }[]
  policies: {
    checkInTime: string
    checkOutTime: string
    cancellationPolicy: string
    petPolicy: string
    smokingPolicy: string
  }
  contact: {
    phone: string
    email: string
    website?: string
  }
  reviews: Array<{
    userId: string
    rating: number
    comment: string
    createdAt: Date
  }>
  averageRating: number
  totalReviews: number
  isActive: boolean
  createdBy: string // Travel agent ID
  createdAt: Date
  updatedAt: Date
}

const HotelSchema = new Schema<IHotel>({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  address: {
    street: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    country: {
      type: String,
      required: true
    },
    zipCode: {
      type: String,
      required: true
    },
    coordinates: {
      latitude: {
        type: Number,
        required: true
      },
      longitude: {
        type: Number,
        required: true
      }
    }
  },
  images: [{
    type: String,
    required: true
  }],
  amenities: [{
    type: String
  }],
  starRating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  pricePerNight: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    required: true,
    default: 'USD'
  },
  availability: [{
    checkIn: {
      type: Date,
      required: true
    },
    checkOut: {
      type: Date,
      required: true
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
  }],
  policies: {
    checkInTime: {
      type: String,
      default: '15:00'
    },
    checkOutTime: {
      type: String,
      default: '11:00'
    },
    cancellationPolicy: {
      type: String,
      required: true
    },
    petPolicy: {
      type: String,
      required: true
    },
    smokingPolicy: {
      type: String,
      required: true
    }
  },
  contact: {
    phone: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    website: {
      type: String
    }
  },
  reviews: [{
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    comment: {
      type: String,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  averageRating: {
    type: Number,
    default: 0
  },
  totalReviews: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
})

// Indexes for better query performance
HotelSchema.index({ 'address.city': 1, 'address.country': 1 })
HotelSchema.index({ starRating: 1 })
HotelSchema.index({ pricePerNight: 1 })
HotelSchema.index({ averageRating: -1 })
HotelSchema.index({ isActive: 1 })

// Calculate average rating before saving
HotelSchema.pre('save', function() {
  if (this.reviews && this.reviews.length > 0) {
    const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0)
    this.averageRating = totalRating / this.reviews.length
    this.totalReviews = this.reviews.length
  }
})

export default mongoose.models.Hotel || mongoose.model<IHotel>('Hotel', HotelSchema)
