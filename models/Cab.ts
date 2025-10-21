import mongoose, { Document, Schema } from 'mongoose'

export interface ICab extends Document {
  _id: string
  driver: {
    name: string
    phone: string
    email: string
    licenseNumber: string
    rating: number
  }
  vehicle: {
    make: string
    model: string
    year: number
    color: string
    licensePlate: string
    capacity: number
    type: 'sedan' | 'suv' | 'van' | 'luxury'
  }
  location: {
    latitude: number
    longitude: number
    address: string
  }
  availability: {
    isAvailable: boolean
    availableFrom: Date
    availableUntil: Date
  }
  pricing: {
    baseFare: number
    perKmRate: number
    perMinuteRate: number
    currency: string
  }
  features: string[]
  images: string[]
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

const CabSchema = new Schema<ICab>({
  driver: {
    name: {
      type: String,
      required: true
    },
    phone: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true
    },
    licenseNumber: {
      type: String,
      required: true,
      unique: true
    },
    rating: {
      type: Number,
      default: 5,
      min: 1,
      max: 5
    }
  },
  vehicle: {
    make: {
      type: String,
      required: true
    },
    model: {
      type: String,
      required: true
    },
    year: {
      type: Number,
      required: true
    },
    color: {
      type: String,
      required: true
    },
    licensePlate: {
      type: String,
      required: true,
      unique: true
    },
    capacity: {
      type: Number,
      required: true,
      min: 1
    },
    type: {
      type: String,
      enum: ['sedan', 'suv', 'van', 'luxury'],
      required: true
    }
  },
  location: {
    latitude: {
      type: Number,
      required: true
    },
    longitude: {
      type: Number,
      required: true
    },
    address: {
      type: String,
      required: true
    }
  },
  availability: {
    isAvailable: {
      type: Boolean,
      default: true
    },
    availableFrom: {
      type: Date,
      default: Date.now
    },
    availableUntil: {
      type: Date
    }
  },
  pricing: {
    baseFare: {
      type: Number,
      required: true,
      min: 0
    },
    perKmRate: {
      type: Number,
      required: true,
      min: 0
    },
    perMinuteRate: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      required: true,
      default: 'USD'
    }
  },
  features: [{
    type: String
  }],
  images: [{
    type: String
  }],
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
CabSchema.index({ 'location.latitude': 1, 'location.longitude': 1 })
CabSchema.index({ 'vehicle.type': 1 })
CabSchema.index({ 'availability.isAvailable': 1 })
CabSchema.index({ 'pricing.baseFare': 1 })
CabSchema.index({ averageRating: -1 })

// Calculate average rating before saving
CabSchema.pre('save', function() {
  if (this.reviews && this.reviews.length > 0) {
    const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0)
    this.averageRating = totalRating / this.reviews.length
    this.totalReviews = this.reviews.length
  }
})

export default mongoose.models.Cab || mongoose.model<ICab>('Cab', CabSchema)
