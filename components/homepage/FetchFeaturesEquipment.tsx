import { getSixApprovedEquipments } from "@/lib/api/equipments"
import type { IEquipment } from "@/types/equipmentTypes"

import FeaturedEquipment from "./FeaturedEquipment"

const FetchFeaturesEquipment = async () => {
  let equipments: IEquipment[] = []

  try {
    const data = await getSixApprovedEquipments()
    equipments = Array.isArray(data) ? data : []
  } catch (error) {
    console.error("Failed to load featured equipment:", error)
  }

  return <FeaturedEquipment featuredEquipment={equipments} />
}

export default FetchFeaturesEquipment
