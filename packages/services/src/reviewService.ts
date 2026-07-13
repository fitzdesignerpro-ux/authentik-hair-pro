import { Review } from "@cabukaka/types"
import { dataService } from "./core/dataService"

import { QueryFilters } from '@cabukaka/types'




export const reviewService = {
  get baseService() {
        return dataService<Review>("reviews");
    },   

}