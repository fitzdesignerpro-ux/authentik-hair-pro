// packages/hooks/useReviews.ts (ou dans ton app)
import { reviewService } from "@cabukaka/services";
import {  QueryFilters, Review } from "@cabukaka/types";
import { useData } from "../core/useData";

export function usereviews( initialFilters?: QueryFilters) {
    // 1. On utilise le hook générique pour le gros du travail
    const { 
        data: reviews, 
        loading, 
        error, 
        refresh, 
        deleteItem, 
        updateItem 
    } = useData<Review>({
        ...reviewService,
        ...reviewService.baseService
    }, initialFilters);

  

    return {
        reviews,
        loading,
        error,
        refresh,
        deletereview: deleteItem,
        updatereview: updateItem,
    };
}