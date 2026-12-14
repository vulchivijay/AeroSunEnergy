import type { Document, ObjectId } from 'mongodb'
import { COLLECTIONS } from '@/lib/auth/collections'
import { getDatabase } from '@/lib/auth/database'

export type CustomerReviewStatus = 'pending' | 'approved' | 'rejected'

export interface CustomerReviewDocument extends Document {
  _id: ObjectId
  full_name: string
  email: string
  town_city: string
  state: string
  review: string
  consent: true
  status: CustomerReviewStatus
  created_at: Date
  updated_at: Date
  reviewed_at?: Date
  reviewed_by?: string
}

export type ApprovedCustomerReview = {
  name: string
  quote: string
  location: string
}

export async function getLatestApprovedCustomerReview(): Promise<ApprovedCustomerReview | null> {
  const database = await getDatabase()
  const review = await database
    .collection<CustomerReviewDocument>(COLLECTIONS.customerReviews)
    .findOne(
      {
        status: 'approved',
        review: {
          $not: /^\s*\[\s*(?:add|insert|replace)\b/i,
        },
      },
      {
        projection: {
          full_name: 1,
          town_city: 1,
          state: 1,
          review: 1,
        },
        sort: { reviewed_at: -1, created_at: -1 },
      },
    )

  if (!review) return null

  return {
    name: review.full_name,
    quote: review.review,
    location: `${review.town_city}, ${review.state}`,
  }
}
