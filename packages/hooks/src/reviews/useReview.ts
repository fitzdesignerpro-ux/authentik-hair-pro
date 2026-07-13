import React from 'react'
import { reviewService } from '@cabukaka/services';
import { Review } from '@cabukaka/types';
import useDataById from '../core/useDataById';

export default function useReview({ id }: { id: string }) {
    const {
        data: review,
        loading,
        error,
        deleteItem,
        updateItem
    } = useDataById<Review>({ service: {
        ...reviewService,
        ...reviewService.baseService
    }, id });

    return {
     review,
     error,
     loading,
     deleteReview: deleteItem,
     updateReview: updateItem,
    }

}
